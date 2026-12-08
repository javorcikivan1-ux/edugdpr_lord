from copy import deepcopy
from pathlib import Path

from docx import Document
from docx.enum.table import WD_CELL_VERTICAL_ALIGNMENT, WD_ROW_HEIGHT_RULE
from docx.enum.text import WD_ALIGN_PARAGRAPH, WD_BREAK, WD_LINE_SPACING
from docx.oxml import OxmlElement
from docx.oxml.ns import qn
from docx.shared import Cm, Pt, RGBColor


SOURCE = Path(r"C:\Users\javor\Desktop\Program_adaptacneho_vzdelavania_SSP_MS_FINAL_opravene.docx")
OUTPUT = Path(r"C:\Users\javor\Desktop\edugdpr.sk\Program_adaptacneho_vzdelavania_SSP_MS_vizualne_upravene.docx")

FONT = "Aptos"
TEXT = "28343B"
ACCENT = "4F6675"
ACCENT_DARK = "344A57"
SOFT = "EDF2F5"
SOFTER = "F7F9FA"
BORDER = "C7D1D7"
WHITE = "FFFFFF"


def set_font(run, size=None, color=None, bold=None):
    run.font.name = FONT
    rpr = run._element.get_or_add_rPr()
    rfonts = rpr.rFonts
    if rfonts is None:
        rfonts = OxmlElement("w:rFonts")
        rpr.insert(0, rfonts)
    for key in ("ascii", "hAnsi", "eastAsia", "cs"):
        rfonts.set(qn(f"w:{key}"), FONT)
    if size is not None:
        run.font.size = Pt(size)
    if color is not None:
        run.font.color.rgb = RGBColor.from_string(color)
    if bold is not None:
        run.bold = bold


def shade(cell, fill):
    tcpr = cell._tc.get_or_add_tcPr()
    shd = tcpr.find(qn("w:shd"))
    if shd is None:
        shd = OxmlElement("w:shd")
        tcpr.append(shd)
    shd.set(qn("w:fill"), fill)
    shd.set(qn("w:val"), "clear")


def set_cell_margins(cell, top=95, start=115, bottom=95, end=115):
    tcpr = cell._tc.get_or_add_tcPr()
    mar = tcpr.first_child_found_in("w:tcMar")
    if mar is None:
        mar = OxmlElement("w:tcMar")
        tcpr.append(mar)
    for tag, value in (("top", top), ("start", start), ("bottom", bottom), ("end", end)):
        node = mar.find(qn(f"w:{tag}"))
        if node is None:
            node = OxmlElement(f"w:{tag}")
            mar.append(node)
        node.set(qn("w:w"), str(value))
        node.set(qn("w:type"), "dxa")


def set_borders(table, color=BORDER, size="4"):
    tblpr = table._tbl.tblPr
    borders = tblpr.find(qn("w:tblBorders"))
    if borders is None:
        borders = OxmlElement("w:tblBorders")
        tblpr.append(borders)
    for edge in ("top", "left", "bottom", "right", "insideH", "insideV"):
        el = borders.find(qn(f"w:{edge}"))
        if el is None:
            el = OxmlElement(f"w:{edge}")
            borders.append(el)
        el.set(qn("w:val"), "single")
        el.set(qn("w:sz"), size)
        el.set(qn("w:space"), "0")
        el.set(qn("w:color"), color)


def keep_row_together(row):
    trpr = row._tr.get_or_add_trPr()
    cant = trpr.find(qn("w:cantSplit"))
    if cant is None:
        trpr.append(OxmlElement("w:cantSplit"))


def format_paragraph(paragraph, size=10.5, color=TEXT, bold=None):
    pf = paragraph.paragraph_format
    pf.space_before = Pt(0)
    pf.space_after = Pt(4)
    pf.line_spacing = 1.08
    for run in paragraph.runs:
        set_font(run, size=size, color=color, bold=bold if bold is not None else run.bold)


doc = Document(SOURCE)

# Page geometry and global styles.
for section in doc.sections:
    section.top_margin = Cm(1.8)
    section.bottom_margin = Cm(1.7)
    section.left_margin = Cm(1.9)
    section.right_margin = Cm(1.9)

styles = doc.styles
normal = styles["Normal"]
normal.font.name = FONT
normal.font.size = Pt(10.5)
normal.font.color.rgb = RGBColor.from_string(TEXT)
normal.paragraph_format.space_after = Pt(5)
normal.paragraph_format.line_spacing = 1.12

for name, size, before, after, color in (
    ("Heading 1", 15.5, 13, 6, ACCENT_DARK),
    ("Heading 2", 12.5, 9, 4, ACCENT),
):
    st = styles[name]
    st.font.name = FONT
    st.font.size = Pt(size)
    st.font.bold = True
    st.font.color.rgb = RGBColor.from_string(color)
    st.paragraph_format.space_before = Pt(before)
    st.paragraph_format.space_after = Pt(after)
    st.paragraph_format.keep_with_next = True

# Standardize body and heading runs while preserving inline emphasis.
for p in doc.paragraphs:
    style = p.style.name if p.style else "Normal"
    if style == "Heading 1":
        format_paragraph(p, 15.5, ACCENT_DARK)
        p.paragraph_format.space_before = Pt(13)
        p.paragraph_format.space_after = Pt(6)
        p.paragraph_format.keep_with_next = True
    elif style == "Heading 2":
        format_paragraph(p, 12.5, ACCENT)
        p.paragraph_format.space_before = Pt(9)
        p.paragraph_format.space_after = Pt(4)
        p.paragraph_format.keep_with_next = True
    else:
        format_paragraph(p, 10.5, TEXT)

# Refine each existing table without changing its content or structure.
for ti, table in enumerate(doc.tables):
    table.autofit = True
    set_borders(table)
    tblpr = table._tbl.tblPr
    look = tblpr.find(qn("w:tblLook"))
    if look is not None:
        look.set(qn("w:firstRow"), "1")
        look.set(qn("w:lastRow"), "0")
        look.set(qn("w:firstColumn"), "0")
        look.set(qn("w:lastColumn"), "0")
        look.set(qn("w:noHBand"), "0")
        look.set(qn("w:noVBand"), "1")

    for ri, row in enumerate(table.rows):
        keep_row_together(row)
        row.height_rule = WD_ROW_HEIGHT_RULE.AT_LEAST
        row.height = Cm(0.72)
        for ci, cell in enumerate(row.cells):
            cell.vertical_alignment = WD_CELL_VERTICAL_ALIGNMENT.CENTER
            set_cell_margins(cell)

            # The first identification table is a label/value table.
            if ti == 0:
                if ci == 0:
                    shade(cell, SOFT)
                else:
                    shade(cell, WHITE if ri % 2 == 0 else SOFTER)
            # Other tables: restrained header + very light zebra rows.
            elif ri == 0:
                shade(cell, ACCENT)
            else:
                shade(cell, WHITE if ri % 2 else SOFTER)

            for p in cell.paragraphs:
                p.paragraph_format.space_before = Pt(0)
                p.paragraph_format.space_after = Pt(0)
                p.paragraph_format.line_spacing = 1.05
                if ti != 0 and ri == 0:
                    p.alignment = WD_ALIGN_PARAGRAPH.CENTER
                for run in p.runs:
                    if ti == 0 and ci == 0:
                        set_font(run, 10, ACCENT_DARK, True)
                    elif ti != 0 and ri == 0:
                        set_font(run, 10, WHITE, True)
                    else:
                        set_font(run, 10, TEXT, run.bold)

# Polish headers/footers if present.
for section in doc.sections:
    for area in (section.header, section.footer):
        for p in area.paragraphs:
            for run in p.runs:
                set_font(run, 8.5, ACCENT)

doc.core_properties.title = "Program adaptačného vzdelávania"
doc.save(OUTPUT)
print(OUTPUT)
