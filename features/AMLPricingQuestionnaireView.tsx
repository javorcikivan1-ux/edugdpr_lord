import React, { useState } from 'react';
import { Building2, CheckCircle2, Loader2, Send } from 'lucide-react';

type Answers = Record<string, string | string[] | boolean>;

const activities = [
  'Vedenie účtovníctva',
  'Činnosť podnikateľských, organizačných a ekonomických poradcov',
  'Sprostredkovanie predaja, prenájmu a kúpy nehnuteľností (realitná činnosť)',
  'Zasielateľstvo',
  'Poskytovanie služieb pre obchodné spoločnosti alebo správu majetku',
  'Prevádzkovanie aukčnej siene alebo dražieb',
  'Obchodovanie s umeleckými dielami, starožitnosťami, drahými kovmi alebo kameňmi',
  'Iná činnosť, ktorá môže podliehať AML režimu'
];

export default function AMLPricingQuestionnaireView() {
  const [answers, setAnswers] = useState<Answers>({ activities: [] });
  const [sending, setSending] = useState(false);
  const [done, setDone] = useState(false);
  const [error, setError] = useState('');
  const [started] = useState(Date.now());
  const set = (id:string,value:string|string[]|boolean) => setAnswers(current => ({...current,[id]:value}));
  const selected = answers.activities as string[];
  const toggleActivity = (activity:string) => set('activities',selected.includes(activity)?selected.filter(item=>item!==activity):[...selected,activity]);
  const missing = !String(answers.company||'').trim() || !String(answers.ico||'').trim() || !String(answers.legalForm||'').trim() || !String(answers.contactName||'').trim() || !String(answers.contactEmail||'').trim() || selected.length===0 || !String(answers.performedActivities||'').trim() || !String(answers.employeeCount||'').trim() || String(answers.branchCount??'').trim()==='' || answers.confirmation!==true || answers.privacy!==true;

  const submit = async () => {
    setSending(true); setError('');
    try {
      const response = await fetch('/api/aml-quote', { method:'POST', headers:{'Content-Type':'application/json','Accept':'application/json'}, body:JSON.stringify({ answers, privacyAccepted:answers.privacy===true, confirmation:answers.confirmation===true, website:'', formStartedAt:started }) });
      const contentType=response.headers.get('content-type')||'';
      if(!contentType.includes('application/json')) throw new Error('Server formulára nie je dostupný. Skúste stránku obnoviť.');
      const result=await response.json();
      if(!response.ok) throw new Error(result.error||'Dotazník sa nepodarilo odoslať.');
      setDone(true); window.scrollTo({top:0,behavior:'smooth'});
    } catch (e:any) { setError(e.message||'Dotazník sa nepodarilo odoslať. Skúste to znova.'); }
    finally { setSending(false); }
  };

  const inputClass='mt-2 w-full rounded-xl border border-slate-300 bg-white p-3.5 outline-none transition focus:border-orange-400 focus:ring-2 focus:ring-orange-200';
  if(done) return <main className="min-h-screen bg-[#f4f8fb] grid place-items-center p-6"><div className="max-w-xl rounded-3xl bg-white p-10 text-center shadow-xl"><CheckCircle2 className="mx-auto text-emerald-500" size={64}/><h1 className="mt-5 text-3xl font-black text-[#002b4e]">Údaje boli odoslané</h1><p className="mt-3 text-slate-600">Ďakujeme. Na základe odpovedí pripravíme cenovú ponuku na AML dokumentáciu.</p></div></main>;

  return <main className="min-h-screen bg-[#f4f8fb] text-slate-800">
    <header className="relative overflow-hidden bg-gradient-to-r from-[#002b4e] via-[#064968] to-[#087f8c] text-white"><div className="absolute -right-16 -top-24 h-56 w-56 rounded-full bg-orange-400/15 blur-3xl"/><div className="relative mx-auto max-w-4xl px-5 py-8"><h1 className="text-2xl font-black md:text-4xl">Dotazník na vytvorenie cenovej ponuky AML dokumentácie</h1></div></header>
    <div className="mx-auto max-w-4xl px-5 py-8"><section className="rounded-3xl border border-slate-100 bg-white p-6 shadow-lg md:p-10"><div className="flex items-start gap-4"><div className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-orange-100 text-orange-500"><Building2/></div><div><h2 className="text-2xl font-black text-[#002b4e]">Základné údaje</h2><p className="mt-1 text-slate-500">Údaje použijeme výlučne na posúdenie rozsahu a vypracovanie cenovej ponuky.</p></div></div>
      <div className="mt-8 grid gap-6 md:grid-cols-2">
        <label className="font-bold text-[#123b59]">Názov firmy / podnikania *<input className={inputClass} value={String(answers.company||'')} onChange={e=>set('company',e.target.value)}/></label>
        <label className="font-bold text-[#123b59]">IČO *<input className={inputClass} value={String(answers.ico||'')} onChange={e=>set('ico',e.target.value)}/></label>
        <label className="font-bold text-[#123b59]">Právna forma *<select className={inputClass} value={String(answers.legalForm||'')} onChange={e=>set('legalForm',e.target.value)}><option value="">Vyberte...</option><option>SZČO</option><option>s. r. o.</option><option>a. s.</option><option>Iná</option></select></label>
        <label className="font-bold text-[#123b59]">Sídlo / miesto podnikania<input className={inputClass} value={String(answers.address||'')} onChange={e=>set('address',e.target.value)}/></label>
        <label className="font-bold text-[#123b59]">Kontaktná osoba *<input className={inputClass} value={String(answers.contactName||'')} onChange={e=>set('contactName',e.target.value)}/></label>
        <label className="font-bold text-[#123b59]">Kontaktný e-mail *<input type="email" className={inputClass} value={String(answers.contactEmail||'')} onChange={e=>set('contactEmail',e.target.value)}/></label>
        <label className="font-bold text-[#123b59]">Telefón<input type="tel" className={inputClass} value={String(answers.contactPhone||'')} onChange={e=>set('contactPhone',e.target.value)}/></label>
        <label className="font-bold text-[#123b59]">Webová stránka<input className={inputClass} placeholder="https://" value={String(answers.websiteUrl||'')} onChange={e=>set('websiteUrl',e.target.value)}/></label>
      </div>

      <div className="mt-10 border-t border-slate-200 pt-8"><h2 className="text-2xl font-black text-[#002b4e]">Rozsah činnosti</h2><p className="mt-1 text-slate-500">Označte všetky AML-relevantné činnosti, ktoré máte zapísané v obchodnom alebo živnostenskom registri.</p><div className="mt-5 grid gap-2 md:grid-cols-2">{activities.map(activity=><label key={activity} className={`flex min-h-[76px] cursor-pointer items-center rounded-xl border p-4 font-semibold leading-snug ${selected.includes(activity)?'border-orange-400 bg-orange-50 text-[#123b59]':'border-slate-200 text-slate-600'}`}><input type="checkbox" className="mr-3 shrink-0 accent-orange-500" checked={selected.includes(activity)} onChange={()=>toggleActivity(activity)}/><span>{activity}</span></label>)}</div>
        <label className="mt-5 block font-bold text-[#123b59]">Ďalšie zapísané alebo vykonávané činnosti<textarea rows={3} className={inputClass} placeholder="Môžete uviesť viac činností presne podľa obchodného alebo živnostenského registra." value={String(answers.otherActivities||'')} onChange={e=>set('otherActivities',e.target.value)}/></label>
        <label className="mt-5 block font-bold text-[#123b59]">Ktoré z označených činností reálne vykonávate? *<span className="mt-1 block text-sm font-normal leading-relaxed text-slate-500">Uveďte, ktoré činnosti skutočne vykonávate a ktoré máte iba zapísané v registri. Povinnosti AML môžu vzniknúť aj pri zapísanej činnosti, hoci ju aktuálne nevykonávate; táto informácia nám pomôže správne určiť rozsah dokumentácie.</span><textarea rows={3} className={inputClass} placeholder="Napr.: Vedenie účtovníctva reálne vykonávame; realitnú činnosť máme iba zapísanú a nevykonávame ju." value={String(answers.performedActivities||'')} onChange={e=>set('performedActivities',e.target.value)}/></label>
      </div>

      <div className="mt-10 grid gap-6 border-t border-slate-200 pt-8 md:grid-cols-2"><label className="font-bold text-[#123b59]">Počet zamestnancov *<span className="mt-1 block text-sm font-normal text-slate-500">Vrátane konateľa, ak je v spoločnosti zamestnaný.</span><input type="number" min="0" className={inputClass} value={String(answers.employeeCount||'')} onChange={e=>set('employeeCount',e.target.value)}/></label><label className="font-bold text-[#123b59]">Počet externých spolupracovníkov<span className="mt-1 block text-sm font-normal text-slate-500">Osoby pracujúce mimo pracovného pomeru.</span><input type="number" min="0" className={inputClass} value={String(answers.externalCount||'')} onChange={e=>set('externalCount',e.target.value)}/></label>
        <label className="font-bold text-[#123b59]">Počet prevádzkarní *<span className="mt-1 block text-sm font-normal text-slate-500">Ak nemáte žiadnu samostatnú prevádzkareň, uveďte 0.</span><input type="number" min="0" className={inputClass} value={String(answers.branchCount??'')} onChange={e=>set('branchCount',e.target.value)}/></label>
        <label className="font-bold text-[#123b59]">Približný počet aktívnych klientov alebo obchodov za rok<span className="mt-1 block text-sm font-normal text-slate-500">Uveďte orientačný ročný počet.</span><input type="number" min="0" className={inputClass} value={String(answers.clientVolume||'')} onChange={e=>set('clientVolume',e.target.value)}/></label>
        <label className="font-bold text-[#123b59]">Máte už AML dokumentáciu?<select className={inputClass} value={String(answers.existingAml||'')} onChange={e=>set('existingAml',e.target.value)}><option value="">Vyberte...</option><option>Áno, aktuálnu</option><option>Áno, ale potrebuje aktualizáciu</option><option>Nie</option><option>Neviem</option></select></label>
        <label className="font-bold text-[#123b59] md:col-span-2">Poznámka<textarea rows={4} className={inputClass} placeholder="Doplňujúce informácie, špecifiká podnikania alebo požiadavky k cenovej ponuke." value={String(answers.note||'')} onChange={e=>set('note',e.target.value)}/></label>
      </div>

      <div className="mt-8 space-y-4 border-t border-slate-200 pt-6"><label className="flex gap-3"><input type="checkbox" className="mt-1 accent-orange-500" checked={answers.confirmation===true} onChange={e=>set('confirmation',e.target.checked)}/><span>Potvrdzujem, že uvedené údaje sú podľa môjho vedomia aktuálne a pravdivé.</span></label><label className="flex gap-3"><input type="checkbox" className="mt-1 accent-orange-500" checked={answers.privacy===true} onChange={e=>set('privacy',e.target.checked)}/><span>Oboznámil/a som sa so <a href="/gdpr" target="_blank" className="font-semibold text-[#087f8c] underline">Zásadami ochrany osobných údajov</a>.</span></label></div>
      {error&&<p className="mt-5 rounded-xl bg-red-50 p-3 text-red-700">{error}</p>}
      <button disabled={missing||sending} onClick={submit} className="mt-7 flex w-full items-center justify-center gap-2 rounded-xl bg-orange-500 px-6 py-4 font-black text-white transition hover:bg-orange-600 disabled:cursor-not-allowed disabled:opacity-40">{sending?<Loader2 className="animate-spin"/>:<Send/>}Odoslať podklady na cenovú ponuku</button>
    </section></div>
  </main>;
}
