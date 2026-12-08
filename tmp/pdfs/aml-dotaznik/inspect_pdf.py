from pypdf import PdfReader

pdf_path = r"C:\Users\javor\Desktop\AML_dotaznik.pdf"
reader = PdfReader(pdf_path)
print("PAGES", len(reader.pages))
fields = reader.get_fields() or {}
print("FIELDS", len(fields))
for index, (name, field) in enumerate(fields.items(), 1):
    print(f"{index}. {name} | type={field.get('/FT')} | value={field.get('/V')}")

print("---FIELD METADATA---")
for name, field in fields.items():
    tooltip = field.get('/TU')
    options = field.get('/Opt')
    if tooltip or options:
        print(f"{name} | tooltip={tooltip} | options={options}")

print("---TEXT---")
for index, page in enumerate(reader.pages, 1):
    print(f"===== PAGE {index} =====")
    print(page.extract_text() or "")
