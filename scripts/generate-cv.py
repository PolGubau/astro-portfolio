"""Generate the public one-page CV (python -m pip install reportlab)."""
from pathlib import Path
from reportlab.lib import colors
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import ParagraphStyle
from reportlab.platypus import Paragraph
from reportlab.pdfgen import canvas

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / "public/files/PolGubau_CV.pdf"
W, H = A4
INK = colors.HexColor("#171717")
SECONDARY = colors.HexColor("#4b5563")
LINE = colors.HexColor("#dedede")
c = canvas.Canvas(str(OUT), pagesize=A4, pageCompression=1)
c.setTitle("Pol Gubau Amores | CTO & Software Engineer")
c.setAuthor("Pol Gubau Amores")

def paragraph(text, x, top, width, size=9.6, leading=13.2, bold=False, color=INK):
    style = ParagraphStyle("cv", fontName="Helvetica-Bold" if bold else "Helvetica", fontSize=size, leading=leading, textColor=color, spaceAfter=0)
    p = Paragraph(text, style)
    _, height = p.wrap(width, H)
    p.drawOn(c,x,top-height)
    return top-height

def section(label, x, top, width):
    top = paragraph(label.upper(),x,top,width,9,11,bold=True,color=SECONDARY)
    c.setStrokeColor(LINE); c.line(x,top-5,x+width,top-5)
    return top-15

def role(name, when, details, x, top, width):
    top=paragraph(name,x,top,width,11,14,True)
    top=paragraph(when,x,top-1,width,8.5,11,color=SECONDARY)-5
    for detail in details:
        top=paragraph("• "+detail,x,top,width)-3
    return top-10

margin=37
main_width=326
side_x=390
side_width=W-side_x-margin
y=H-40
y=paragraph("Pol Gubau Amores",margin,y,W-2*margin,29,33,True)
y=paragraph("Co-founder &amp; CTO · Software Engineer",margin,y-4,W-2*margin,15,19)
y=paragraph('Mataró, Barcelona · <link href="mailto:hola@polgubau.com">hola@polgubau.com</link> · <link href="https://polgubau.com">polgubau.com</link>',margin,y-9,W-2*margin,10,14,color=SECONDARY)
y=paragraph("I build custom business software, accessible digital products and AI integrations. My background combines software architecture, product design, open source and technical leadership.",margin,y-14,W-2*margin,11,15)-18
start=y
y=section("Experience",margin,y,main_width)
y=role("Co-founder &amp; CTO · Doscientos","Jan 2026 – present · Mataró, Spain",[
    "Lead engineering for custom B2B software, CRM platforms and operational backoffices.",
    "Design reusable architecture, product workflows and shared packages; build task-scoped MCP integrations for AI-assisted operations.",
    "Connect technical decisions to delivery, maintainability and business needs."],margin,y,main_width)
y=role("Frontend Engineer &amp; UX · Mesalvo","Previous experience · joined Sep 2022 · Freiburg, Germany",[
    "Built a company-wide UI ecosystem of 270+ reusable components and logic libraries.",
    "Developed 15+ React projects and a multi-tenant admin portal covering 20+ applications.",
    "Improved accessibility, testing, dynamic theming and CI/CD performance."],margin,y,main_width)
y=role("Technical Instructor","From Feb 2023 · Barcelona",["Mentored 35+ students in React, JavaScript and Python."],margin,y,main_width)
y=role("Freelance Developer","Aug 2021 – Apr 2023",["Delivered end-to-end software projects in collaboration with designers."],margin,y,main_width)
y=role("Graphic Designer · NUWE","Feb 2021 – Oct 2023",["Created marketing assets and visual identity guidelines."],margin,y,main_width)
y=section("Education",margin,y,main_width)
y=paragraph("<b>Universitat Autònoma de Barcelona</b> · Interactive Communication (2018–2024). Thesis and eight courses with honours.",margin,y,main_width)-5
y=paragraph("<b>Linnaeus University</b> · Erasmus, Business &amp; Marketing (2022–2023).<br/><b>Universidad de Salamanca</b> · SICUE, Storytelling &amp; Media (2023–2024).",margin,y,main_width)

r=section("Selected work",side_x,start,side_width)
for title,desc,url in [
 ("Doscientos","Custom business software, operations and MCP.","https://polgubau.com/projects/doscientos"),
 ("Pol-UI","Open-source React design system; 150+ accessible components.","https://polgubau.com/projects/polui"),
 ("Les Santes","Mobile app, web and CMS for Mataró’s festival.","https://polgubau.com/projects/les-santes"),
 ("Wisemark","CLI for tracking TODO deadlines.","https://polgubau.com/projects/wisemark")]:
    r=paragraph(f'<link href="{url}"><b>{title}</b></link>',side_x,r,side_width,10,13)
    r=paragraph(desc,side_x,r-2,side_width,9.2,12.5,color=SECONDARY)-8
r=section("Technical stack",side_x,r-3,side_width)
r=paragraph("TypeScript, React, Next.js, Astro, React Native, Node.js, PostgreSQL, Supabase, MCP, Tailwind, Vite, Storybook, Vitest, GitHub Actions, Vercel, Docker, Figma.",side_x,r,side_width)-15
r=section("Languages",side_x,r,side_width)
r=paragraph("Catalan &amp; Spanish — native<br/>English — C1<br/>German — intermediate",side_x,r,side_width)-15
r=section("Profiles",side_x,r,side_width)
r=paragraph('<link href="https://github.com/PolGubau">github.com/PolGubau</link><br/><link href="https://www.linkedin.com/in/polgubauamores/">linkedin.com/in/polgubauamores</link><br/><link href="https://polgubau.com/projects">polgubau.com/projects</link>',side_x,r,side_width,8.5,13)
assert min(y,r)>38, (y,r)
c.setStrokeColor(LINE); c.line(margin,32,W-margin,32)
c.setFillColor(SECONDARY); c.setFont("Helvetica",8); c.drawString(margin,20,"Updated December 2026"); c.drawRightString(W-margin,20,"polgubau.com")
c.showPage(); c.save()
print(OUT)
