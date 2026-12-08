import json
from pypdf import PdfReader

reader = PdfReader(r"C:\Users\javor\Desktop\AML_dotaznik.pdf")
data = {}
for name, field in (reader.get_fields() or {}).items():
    tooltip = field.get('/TU')
    if tooltip and str(tooltip).startswith('Prečo je údaj potrebný:'):
        data[name] = str(tooltip)
print(json.dumps(data, ensure_ascii=False, indent=2))
