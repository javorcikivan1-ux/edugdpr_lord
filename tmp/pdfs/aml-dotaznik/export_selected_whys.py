import re
from pypdf import PdfReader

fields = PdfReader(r"C:\Users\javor\Desktop\AML_dotaznik.pdf").get_fields() or {}
names = ['company_name','q5__0','client_count','q10__0','foreign_links','employee_count','external_count','q14','q16','q78','aml_existing_system','q24__0','kuv_process','q26','q27','risk_assigned','q30','enhanced','q31','q33_detail','q34','q35','q36','q37','ownership_flags__0','q63','q64','risk_matrix__third_party','crypto_clients','q44_detail','q57','fsj_registration','q69','payment_controls','q71','aml_role','aml_phone','aml_statutory','aml_deputy','systems','q85__0','q89','documents_available__0']
for name in names:
    raw = str(fields[name].get('/TU', ''))
    body = raw.replace('Prečo je údaj potrebný:\n','')
    parts = body.split('\n\nPrávny základ:\n')
    prose = parts[0]
    remove_starts = ('Zákon nevyžaduje túto konkrétnu otázku', 'Neexistuje univerzálny počet', 'Ide o zisťovanie plnenia uvedenej zákonnej povinnosti', 'Zaslanie všetkých uvedených dokumentov nie je')
    sentences = re.split(r'(?<=[.!?])\s+', prose)
    sentences = [s for s in sentences if not s.startswith(remove_starts)]
    cleaned = ' '.join(sentences).strip()
    legal = parts[1].strip() if len(parts)>1 else ''
    print(f"{name}\n{cleaned}\nPrávny základ: {legal}\n---")
