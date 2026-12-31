import { writeFile } from 'node:fs/promises'
import { resolve } from 'node:path'
import { fileURLToPath } from 'node:url'


const DOWNLOADS_API = 'https://api.npmjs.org'
const REGISTRY_API = 'https://registry.npmjs.org'
const FIRST_AVAILABLE_DAY = '2015-01-10'
const SEARCH_PAGE_SIZE = 250
const DOWNLOAD_REQUEST_INTERVAL = 1_250
const MAX_RATE_LIMIT_RETRIES = 5

function sleep(milliseconds) {
  return new Promise((resolve) => setTimeout(resolve, milliseconds))
}

function dateAtUtc(value) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) throw new Error(`Invalid date: ${value}`)
  const date = new Date(`${value}T00:00:00.000Z`)
  if (Number.isNaN(date.valueOf()) || date.toISOString().slice(0, 10) !== value) {
    throw new Error(`Invalid date: ${value}`)
  }
  return date
}

function formatDate(date) {
  return date.toISOString().slice(0, 10)
}

function yesterday() {
  const date = new Date()
  date.setUTCDate(date.getUTCDate() - 1)
  return formatDate(date)
}

export function splitDateRange(from, to) {
  const end = dateAtUtc(to)
  const ranges = []
  let start = dateAtUtc(from)

  while (start <= end) {
    const next = new Date(start)
    next.setUTCMonth(next.getUTCMonth() + 18)
    next.setUTCDate(next.getUTCDate() - 1)
    const rangeEnd = next > end ? end : next
    ranges.push({ from: formatDate(start), to: formatDate(rangeEnd) })
    start = new Date(rangeEnd)
    start.setUTCDate(start.getUTCDate() + 1)
  }

  return ranges
}

export function parseArguments(args) {
  const options = {
    scopes: [],
    from: FIRST_AVAILABLE_DAY,
    to: yesterday(),
    output: 'npm-downloads-report.json',
  }

  for (let index = 0; index < args.length; index += 1) {
    const argument = args[index]
    if (argument === '--help' || argument === '-h') return { help: true }
    const equalIndex = argument.indexOf('=')
    const flag = equalIndex === -1 ? argument : argument.slice(0, equalIndex)
    const value = equalIndex === -1 ? args[++index] : argument.slice(equalIndex + 1)
    if (!value || value.startsWith('--')) throw new Error(`Missing value for ${flag}`)

    if (flag === '--user') options.user = value
    else if (flag === '--scope') options.scopes.push(value.replace(/^@/, ''))
    else if (flag === '--from') options.from = value
    else if (flag === '--to') options.to = value
    else if (flag === '--output') options.output = value
    else throw new Error(`Unknown option: ${flag}`)
  }

  if (!options.user && options.scopes.length === 0) {
    throw new Error('Provide --user, at least one --scope, or both.')
  }
  if (dateAtUtc(options.from) > dateAtUtc(options.to))
    throw new Error('--from must be before or equal to --to.')
  options.scopes = [...new Set(options.scopes)]
  return options
}

async function getJson(url, fetchImpl) {
  for (let attempt = 0; attempt <= MAX_RATE_LIMIT_RETRIES; attempt += 1) {
    const response = await fetchImpl(url, { signal: AbortSignal.timeout(20_000) })
    if (response.ok) return response.json()
    if (response.status !== 429 || attempt === MAX_RATE_LIMIT_RETRIES) {
      throw new Error(`Request failed (${response.status}): ${url}`)
    }

    const retryAfterHeader = response.headers.get('retry-after')
    const retryAfter = retryAfterHeader ? Number(retryAfterHeader) : Number.NaN
    const delay = Number.isFinite(retryAfter) && retryAfter > 0
      ? retryAfter * 1_000
      : 2 ** attempt * 1_000
    console.warn(`Rate limited by npm; retrying in ${delay / 1_000}s...`)
    await sleep(Math.min(delay, 30_000))
  }
}

async function findPackages(query, fetchImpl) {
  const packages = []
  for (let from = 0; ; from += SEARCH_PAGE_SIZE) {
    const url = new URL('/-/v1/search', REGISTRY_API)
    url.searchParams.set('text', query)
    url.searchParams.set('size', String(SEARCH_PAGE_SIZE))
    url.searchParams.set('from', String(from))
    const result = await getJson(url, fetchImpl)
    const objects = Array.isArray(result.objects) ? result.objects : []
    packages.push(...objects.map((item) => item.package?.name).filter(Boolean))
    if (objects.length < SEARCH_PAGE_SIZE || packages.length >= result.total) return packages
  }
}

async function findScopePackages(scope, fetchImpl) {
  const path = `/-/org/${encodeURIComponent(scope)}/package`
  const result = await getJson(new URL(path, REGISTRY_API), fetchImpl)
  return Object.keys(result)
}

async function findPackageCreatedAt(name, fetchImpl) {
  const result = await getJson(new URL(`/${encodeURIComponent(name)}`, REGISTRY_API), fetchImpl)
  const createdAt = result.time?.created
  if (typeof createdAt !== 'string') return undefined

  const date = new Date(createdAt)
  return Number.isNaN(date.valueOf()) ? undefined : formatDate(date)
}

async function collectPackageDownloads(names, options, fetchImpl, onProgress) {
  const downloads = new Map(names.map((name) => [name, 0]))
  const createdAt = await mapWithConcurrency(names, 1, (name) => findPackageCreatedAt(name, fetchImpl))
  const requests = names.flatMap((name, index) => {
    const from = createdAt[index] && createdAt[index] > options.from ? createdAt[index] : options.from
    return from > options.to ? [] : splitDateRange(from, options.to).map((range) => ({ name, range }))
  })

  onProgress({ current: 0, total: requests.length })
  for (const [index, { name, range }] of requests.entries()) {
    if (index > 0 && index % 10 === 0) onProgress({ current: index, total: requests.length })
    const path = `/downloads/point/${range.from}:${range.to}/${encodeURIComponent(name)}`
    const result = await getJson(new URL(path, DOWNLOADS_API), fetchImpl)

    if (typeof result.downloads === 'number' && typeof result.package === 'string') {
      downloads.set(result.package, (downloads.get(result.package) ?? 0) + result.downloads)
    }
    await sleep(DOWNLOAD_REQUEST_INTERVAL)
  }
  return downloads
}

async function mapWithConcurrency(items, limit, callback) {
  const results = []
  let nextIndex = 0
  async function worker() {
    while (nextIndex < items.length) {
      const index = nextIndex
      nextIndex += 1
      results[index] = await callback(items[index])
    }
  }
  await Promise.all(Array.from({ length: Math.min(limit, items.length) }, worker))
  return results
}

export async function collectReport(options, fetchImpl = fetch, onProgress = () => { }) {
  const sources = [
    ...(options.user ? [{ type: 'user', value: options.user }] : []),
    ...options.scopes.map((scope) => ({ type: 'scope', value: scope })),
  ]
  // npm's organization endpoint is rate-limited more aggressively than downloads.
  const discovered = await mapWithConcurrency(sources, 1, ({ type, value }) =>
    type === 'user' ? findPackages(`maintainer:${value}`, fetchImpl) : findScopePackages(value, fetchImpl),
  )
  const names = [...new Set(discovered.flat())].sort((left, right) => left.localeCompare(right))
  const downloads = await collectPackageDownloads(names, options, fetchImpl, onProgress)
  const packages = names.map((name) => ({ name, downloads: downloads.get(name) ?? 0 }))

  return {
    generatedAt: new Date().toISOString(),
    period: { from: options.from, to: options.to },
    sources: { user: options.user ?? null, scopes: options.scopes },
    totals: {
      packages: packages.length,
      downloads: packages.reduce((total, item) => total + item.downloads, 0),
    },
    packages: packages.sort(
      (left, right) => right.downloads - left.downloads || left.name.localeCompare(right.name),
    ),
  }
}

export const usage = `Usage: pnpm npm:downloads -- (--user <npm-user> | --scope <scope>) [options]

Options:
  --scope <scope>    Include a public npm scope; repeat for each organization.
  --from <YYYY-MM-DD>  First day to include (default: ${FIRST_AVAILABLE_DAY}).
  --to <YYYY-MM-DD>    Last day to include (default: yesterday, UTC).
  --output <file>    JSON output path (default: npm-downloads-report.json).`

async function main() {
  try {
    const options = parseArguments(process.argv.slice(2))
    if (options.help) return console.info(usage)
    const report = await collectReport(options, fetch, ({ current, total }) =>
      console.info(`Fetching historical totals: ${current}/${total} requests completed...`),
    )
    await writeFile(resolve(options.output), `${JSON.stringify(report, null, 2)}\n`)
    console.info(
      `Report written to ${options.output}: ${report.totals.downloads} downloads across ${report.totals.packages} packages.`,
    )
  } catch (error) {
    console.error(error.message)
    console.error(usage)
    process.exitCode = 1
  }
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) await main()
