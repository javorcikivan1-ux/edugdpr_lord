import React, { useEffect, useRef, useState } from 'react';
import { ArrowLeft, Building2, Check, CheckCircle2, ExternalLink, FileText, Loader2, LogOut, Plus, RefreshCw, ShieldCheck, ShoppingBag, X } from 'lucide-react';
import { supabase } from '../lib/supabase';
import { useAuth } from './AuthService';
import LegalSyncDocuments from './LegalSyncDocuments';

type AuthMode = 'login' | 'register';
type Member = { account_id: string; role: string };
type Account = { id: string; company_name: string; ico: string; contact_name: string };
type Shop = { id: string; name: string; url: string; platform: string; status: string; created_at: string };

const emptyRegistration = { email: '', password: '', companyName: '', ico: '', contactName: '' };
const emptyShop = { name: '', url: '', platform: 'Shoptet' };
const LEGALSYNC_DEFAULT_ICO = 'NEUVEDENE';

const normalizeUrl = (value: string) => {
  const prepared = /^https?:\/\//i.test(value.trim()) ? value.trim() : `https://${value.trim()}`;
  const parsed = new URL(prepared);
  if (!['http:', 'https:'].includes(parsed.protocol) || !parsed.hostname.includes('.')) throw new Error('Zadajte platnú URL adresu e-shopu.');
  return parsed.toString().replace(/\/$/, '');
};

export default function LegalSyncApp() {
  const { logout: logoutSharedAuth } = useAuth();
  const isRegistrationEntry = typeof window !== 'undefined' && new URLSearchParams(window.location.search).get('mode') === 'register';
  const [loading, setLoading] = useState(true);
  const [isLoggingOut, setIsLoggingOut] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [authMode, setAuthMode] = useState<AuthMode>(() => {
    if (typeof window === 'undefined') return 'register';
    return new URLSearchParams(window.location.search).get('mode') === 'login' ? 'login' : 'register';
  });
  const [registrationStep, setRegistrationStep] = useState<1 | 2>(1);
  const [confirmPassword, setConfirmPassword] = useState('');
  const [privacyConsent, setPrivacyConsent] = useState(false);
  const [termsConsent, setTermsConsent] = useState(false);
  const [user, setUser] = useState<any>(null);
  const [member, setMember] = useState<Member | null>(null);
  const [account, setAccount] = useState<Account | null>(null);
  const [shops, setShops] = useState<Shop[]>([]);
  const [selectedShopId, setSelectedShopId] = useState<string | null>(null);
  const [registration, setRegistration] = useState(emptyRegistration);
  const [shopForm, setShopForm] = useState(emptyShop);
  const [showShopForm, setShowShopForm] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const particlesInitRef = useRef(false);

  useEffect(() => {
    if (loading || user) return;
    if (!particlesInitRef.current && (window as any).tsParticles) {
      (window as any).tsParticles.load('legalsync-auth-tsparticles', {
        fpsLimit: 60,
        interactivity: {
          events: { onHover: { enable: true, mode: 'grab' }, onClick: { enable: true, mode: 'push' }, resize: true },
          modes: { grab: { distance: 180, links: { opacity: 0.4 } }, push: { quantity: 4 } }
        },
        particles: {
          color: { value: ['#ffffff', '#F7941D'] },
          links: { color: '#ffffff', distance: 130, enable: true, opacity: 0.08, width: 1 },
          move: { enable: true, speed: 0.5, direction: 'none', outModes: { default: 'out' } },
          number: { density: { enable: true, area: 800 }, value: 90 },
          opacity: { value: { min: 0.1, max: 0.4 } },
          shape: { type: 'circle' },
          size: { value: { min: 1, max: 2 } }
        },
        detectRetina: true
      });
      particlesInitRef.current = true;
    }
  }, [loading, user]);

  const loadLegalSync = async (authUser: any) => {
    setLoading(true);
    setError('');
    setUser(authUser);
    setMember(null); setAccount(null); setShops([]);
    if (!authUser) { setLoading(false); return; }

    const { data: membership, error: membershipError } = await supabase
      .from('legalsync_members').select('account_id, role').eq('user_id', authUser.id).maybeSingle();
    if (membershipError) {
      if (membershipError.code === '42P01' || membershipError.code === 'PGRST205') setError('LegalSync databáza ešte nie je aktivovaná. Je potrebné aplikovať pripravenú SQL migráciu.');
      else setError(membershipError.message);
      setLoading(false); return;
    }
    if (!membership) { setLoading(false); return; }
    setMember(membership);

    const [{ data: accountData, error: accountError }, { data: shopData, error: shopsError }] = await Promise.all([
      supabase.from('legalsync_accounts').select('id, company_name, ico, contact_name').eq('id', membership.account_id).single(),
      supabase.from('legalsync_shops').select('id, name, url, platform, status, created_at').eq('account_id', membership.account_id).order('created_at', { ascending: true })
    ]);
    if (accountError || shopsError) setError(accountError?.message || shopsError?.message || 'Údaje LegalSync sa nepodarilo načítať.');
    else { setAccount(accountData); setShops(shopData || []); }
    setLoading(false);
  };

  useEffect(() => {
    let active = true;
    if (isRegistrationEntry) {
      // Explicitný vstup cez „Registrovať sa“ musí vždy zobraziť čistý
      // registračný formulár, aj keď v prehliadači zostala staršia session.
      void logoutSharedAuth().finally(() => {
        if (active) void loadLegalSync(null);
      });
    } else {
      supabase.auth.getSession().then(({ data }) => active && loadLegalSync(data.session?.user || null));
    }
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      if (isRegistrationEntry) return;
      // Supabase neodporúča čakať na ďalšie Supabase volania priamo
      // v auth callbacku. Presun mimo callbacku zabráni možnému zablokovaniu.
      window.setTimeout(() => {
        if (active) void loadLegalSync(session?.user || null);
      }, 0);
    });
    return () => { active = false; subscription.unsubscribe(); };
  }, []);

  useEffect(() => {
    if (!user || member || registration.companyName) return;
    const meta = user.user_metadata || {};
    if (!meta.legalsync_company_name) return;
    setRegistration(current => ({
      ...current,
      companyName: meta.legalsync_company_name || '',
      ico: meta.legalsync_ico || '',
      contactName: meta.legalsync_contact_name || ''
    }));
  }, [user, member, registration.companyName]);

  const activateAccount = async (companyName: string, ico: string, contactName: string) => {
    const { error: rpcError } = await supabase.rpc('activate_legalsync_account', {
      p_company_name: companyName.trim(), p_ico: ico.trim(), p_contact_name: contactName.trim()
    });
    if (rpcError) throw rpcError;
    const { data } = await supabase.auth.getUser();
    await loadLegalSync(data.user);
  };

  const handleRegister = async (event: React.FormEvent) => {
    event.preventDefault(); setSubmitting(true); setError(''); setMessage('');
    try {
      if (registration.password !== confirmPassword) throw new Error('Heslá sa nezhodujú.');
      if (!privacyConsent || !termsConsent) throw new Error('Pred registráciou potvrďte oba súhlasy.');
      const { data, error: signUpError } = await supabase.auth.signUp({
        email: registration.email.trim(), password: registration.password,
        options: {
          emailRedirectTo: `${window.location.origin}/legalsync`,
          data: { product: 'legalsync', legalsync_company_name: registration.companyName.trim(), legalsync_ico: LEGALSYNC_DEFAULT_ICO, legalsync_contact_name: registration.contactName.trim() }
        }
      });
      if (signUpError) {
        if (/already|registered|exists/i.test(signUpError.message)) { setAuthMode('login'); throw new Error('Účet s týmto e-mailom už existuje. Prihláste sa a LegalSync bezpečne aktivujete po prihlásení.'); }
        throw signUpError;
      }
      if (data.session) await activateAccount(registration.companyName, LEGALSYNC_DEFAULT_ICO, registration.contactName);
      else setMessage('Registračný e-mail bol odoslaný. Najprv potvrďte e-mailovú adresu a potom sa prihláste do LegalSync.');
    } catch (e: any) { setError(e.message || 'Registrácia sa nepodarila.'); }
    finally { setSubmitting(false); }
  };

  const handleLogin = async (event: React.FormEvent) => {
    event.preventDefault(); setSubmitting(true); setError(''); setMessage('');
    try {
      const { error: loginError } = await supabase.auth.signInWithPassword({ email: registration.email.trim(), password: registration.password });
      if (loginError) throw loginError;
    } catch (e: any) { setError(e.message || 'Prihlásenie sa nepodarilo.'); }
    finally { setSubmitting(false); }
  };

  const handleActivation = async (event: React.FormEvent) => {
    event.preventDefault(); setSubmitting(true); setError('');
    try { await activateAccount(registration.companyName, LEGALSYNC_DEFAULT_ICO, registration.contactName || registration.companyName); }
    catch (e: any) { setError(e.message || 'Aktivácia LegalSync sa nepodarila.'); }
    finally { setSubmitting(false); }
  };

  const handleLogout = async () => {
    setIsLoggingOut(true);
    setSubmitting(true);
    setError('');
    try {
      await logoutSharedAuth();
      setUser(null);
      setMember(null);
      setAccount(null);
      setShops([]);
      setSelectedShopId(null);
      sessionStorage.removeItem('lastView');
      window.location.replace('/');
    } catch (e: any) {
      setError(e.message || 'Odhlásenie sa nepodarilo. Skúste to znova.');
      setSubmitting(false);
      setIsLoggingOut(false);
    }
  };

  const addShop = async (event: React.FormEvent) => {
    event.preventDefault(); if (!member) return; setSubmitting(true); setError('');
    try {
      const url = normalizeUrl(shopForm.url);
      const { data, error: insertError } = await supabase.from('legalsync_shops').insert({
        account_id: member.account_id, name: shopForm.name.trim(), url, platform: shopForm.platform, created_by: user.id
      }).select('id, name, url, platform, status, created_at').single();
      if (insertError) throw insertError;
      setShops(current => [...current, data]); setShopForm(emptyShop); setShowShopForm(false);
    } catch (e: any) { setError(e.message || 'E-shop sa nepodarilo pridať.'); }
    finally { setSubmitting(false); }
  };

  if (loading || isLoggingOut) return <div className="min-h-screen bg-[#f4f8fb] grid place-items-center"><Loader2 className="animate-spin text-[#087f8c]" size={42} /></div>;

  if (!user) return <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-gradient-to-br from-[#001a2e] via-[#002b4e] to-[#003d5c] p-4 font-sans">
    <div id="legalsync-auth-tsparticles" className="absolute inset-0 z-0"/>
    <div className="relative z-10 w-full max-w-lg bg-white/8 backdrop-blur-2xl border border-white/10 rounded-[2rem] overflow-hidden shadow-2xl p-8 text-white">
      {authMode === 'register' && <div>
        <div className="mb-5 flex justify-center">
          <img src="/legalsync-logo-auth.png" alt="LegalSync" className="h-14 w-auto max-w-[300px] object-contain drop-shadow-lg"/>
        </div>
        <div className="flex items-center justify-center gap-2"><div className={`grid h-8 w-8 place-items-center rounded-full text-sm font-bold ${registrationStep===1?'bg-orange-500 text-white':'bg-emerald-500 text-white'}`}>{registrationStep===1?'1':<Check size={16}/>}</div><div className="h-1 w-14 rounded-full bg-orange-500"/><div className={`grid h-8 w-8 place-items-center rounded-full text-sm font-bold ${registrationStep===2?'bg-orange-500 text-white':'bg-white/15 text-white/50'}`}>2</div></div>
        <p className="mt-2 text-center text-sm font-medium text-white/80">{registrationStep===1?'Základné údaje':'Heslo a súhlasy'}</p>
      </div>}

      {authMode === 'register' && registrationStep === 1 && <form onSubmit={event=>{event.preventDefault();setError('');setRegistrationStep(2)}} className="mt-6 space-y-3 animate-in fade-in duration-500">
        <Input label="Názov spoločnosti" value={registration.companyName} onChange={v=>setRegistration({...registration,companyName:v})} placeholder="Firma s.r.o."/>
        <Input label="Celé meno" value={registration.contactName} onChange={v=>setRegistration({...registration,contactName:v})} placeholder="Ján Novák"/>
        <Input label="E-mail" type="email" value={registration.email} onChange={v=>setRegistration({...registration,email:v})} placeholder="vas@email.sk"/>
        {error&&<Notice kind="error">{error}</Notice>}
        <button className="mt-4 w-full rounded-xl bg-gradient-to-r from-brand-orange to-brand-orange/90 py-3 text-sm font-bold uppercase text-white shadow-lg transition-all active:scale-[0.98]">Pokračovať na krok 2</button>
        <div className="flex items-center justify-between pt-2"><button type="button" onClick={()=>window.location.assign('/')} className="text-sm font-medium text-white/60 transition-colors hover:text-white"><ArrowLeft size={14} className="mr-2 inline"/> Späť</button><button type="button" onClick={()=>window.location.assign('/')} className="text-sm font-medium text-white/40 transition-colors hover:text-white">Zrušiť</button></div>
      </form>}

      {authMode === 'register' && registrationStep === 2 && <form onSubmit={handleRegister} className="mt-6 space-y-3 animate-in fade-in duration-500">
        <Input label="Heslo" type="password" value={registration.password} onChange={v=>setRegistration({...registration,password:v})} minLength={6} placeholder="••••••"/>
        <Input label="Zopakujte heslo" type="password" value={confirmPassword} onChange={setConfirmPassword} minLength={6} placeholder="••••••"/>
        <div className="space-y-3 pt-2">
          <Consent checked={privacyConsent} onChange={setPrivacyConsent}>Oboznámil/a som sa so <a href="/zasady-ochrany-osobnych-udajov-gdpr.html" target="_blank" rel="noreferrer" className="text-orange-400 underline">Zásadami ochrany osobných údajov</a>.</Consent>
          <Consent checked={termsConsent} onChange={setTermsConsent}>Oboznámil/a som sa s <a href="/podmienky-pouzivania.html" target="_blank" rel="noreferrer" className="text-orange-400 underline">podmienkami používania</a> a súhlasím s nimi.</Consent>
        </div>
        {message&&<Notice kind="success">{message}</Notice>}{error&&<Notice kind="error">{error}</Notice>}
        <button disabled={submitting || !privacyConsent || !termsConsent} className="w-full rounded-xl bg-gradient-to-r from-brand-orange to-brand-orange/90 py-3 text-sm font-bold uppercase text-white shadow-lg transition-all active:scale-[0.98] disabled:opacity-50">{submitting?<Loader2 className="mx-auto animate-spin"/>:'Vytvoriť účet'}</button>
        <div className="flex items-center justify-between pt-2"><button type="button" onClick={()=>setRegistrationStep(1)} className="text-sm font-medium text-white/60 transition-colors hover:text-white"><ArrowLeft size={14} className="mr-2 inline"/> Späť</button><button type="button" onClick={()=>window.location.assign('/')} className="text-sm font-medium text-white/40 transition-colors hover:text-white">Zrušiť</button></div>
      </form>}

      {authMode === 'login' && <form onSubmit={handleLogin} className="mt-6 space-y-3.5 animate-in fade-in duration-300">
        <div className="mb-8 flex justify-center"><img src="/legalsync-logo-auth.png" alt="LegalSync" className="h-16 w-auto max-w-[320px] object-contain drop-shadow-lg"/></div>
        <Input label="E-mail" type="email" value={registration.email} onChange={v=>setRegistration({...registration,email:v})} placeholder="vas@email.sk"/><Input label="Heslo" type="password" value={registration.password} onChange={v=>setRegistration({...registration,password:v})} minLength={6} placeholder="••••••"/>
        {message&&<Notice kind="success">{message}</Notice>}{error&&<Notice kind="error">{error}</Notice>}
        <button disabled={submitting} className="w-full rounded-xl bg-gradient-to-r from-brand-orange to-brand-orange/90 py-3 text-sm font-bold uppercase text-white shadow-lg transition-all active:scale-[0.98] disabled:opacity-50">{submitting?<Loader2 className="mx-auto animate-spin"/>:'Prihlásiť sa'}</button>
        <div className="flex items-center justify-between pt-2"><button type="button" onClick={()=>{setAuthMode('register');setRegistrationStep(1)}} className="text-sm font-medium text-white/60 hover:text-white">Nemáte účet? <span className="text-brand-orange underline">Zaregistrujte sa</span></button><button type="button" onClick={()=>window.location.assign('/')} className="text-sm font-medium text-white/40 hover:text-white">Späť</button></div>
      </form>}
    </div>
  </div>;

  if (!member || !account) {
    return <div className="min-h-screen bg-[#f4f8fb] grid place-items-center p-4"><form onSubmit={handleActivation} className="w-full max-w-lg bg-white rounded-3xl p-7 shadow-xl"><img src="/legalsync-logo.png" alt="LegalSync" className="h-16 w-auto max-w-[280px] object-contain object-left"/><h1 className="mt-6 text-2xl font-black text-[#002b4e]">Aktivácia LegalSync</h1><p className="mt-3 text-sm text-slate-500">Ste prihlásený ako <strong>{user.email}</strong>. Doplňte údaje účtu.</p><div className="mt-6 space-y-4"><Input light label="Názov spoločnosti" value={registration.companyName} onChange={v=>setRegistration({...registration,companyName:v})}/><Input light label="Celé meno" value={registration.contactName} onChange={v=>setRegistration({...registration,contactName:v})}/>{error&&<Notice kind="error">{error}</Notice>}<button disabled={submitting} className="w-full rounded-xl bg-[#087f8c] py-3 font-bold text-white disabled:opacity-50">{submitting?<Loader2 className="mx-auto animate-spin"/>:'Aktivovať LegalSync'}</button><button type="button" disabled={submitting} onClick={()=>void handleLogout()} className="w-full text-sm text-slate-500 disabled:opacity-50">Odhlásiť sa</button></div></form></div>;
  }

  return <div className="min-h-screen bg-[#f4f8fb] text-slate-800">
    <header className="bg-gradient-to-r from-[#002b4e] to-[#087f8c] text-white"><div className="mx-auto max-w-6xl px-5 py-4 flex items-center justify-between gap-4"><div className="flex items-center gap-4"><div className="rounded-xl bg-white px-3 py-2"><img src="/legalsync-logo.png" alt="LegalSync" className="h-9 w-auto max-w-[180px] object-contain"/></div><div className="hidden sm:block text-sm text-white/65">{account.company_name}</div></div><button disabled={submitting} onClick={()=>void handleLogout()} className="flex items-center gap-2 rounded-xl border border-white/15 px-4 py-2 text-sm hover:bg-white/10 disabled:opacity-50">{submitting?<Loader2 className="animate-spin" size={16}/>:<LogOut size={16}/>} <span className="hidden sm:inline">Odhlásiť sa</span></button></div></header>
    <main className="mx-auto max-w-6xl px-5 py-8 space-y-8">
      {error&&<Notice kind="error">{error}</Notice>}
      <section><div className="flex items-center justify-between gap-4"><div><h2 className="text-2xl font-black text-[#002b4e]">Moje e-shopy</h2><p className="mt-1 text-sm text-slate-500">E-shopy priradené k účtu {account.company_name}</p></div><button onClick={()=>setShowShopForm(true)} className="flex items-center gap-2 rounded-xl bg-orange-500 px-4 py-3 text-sm font-bold text-white"><Plus size={18}/> Pridať e-shop</button></div>
        {shops.length===0?<div className="mt-5 rounded-3xl border border-dashed border-slate-300 bg-white p-10 text-center"><ShoppingBag className="mx-auto text-slate-300" size={42}/><h3 className="mt-3 font-bold text-[#002b4e]">Zatiaľ nemáte pridaný e-shop</h3><p className="mt-1 text-sm text-slate-500">Pridajte prvý e-shop, pre ktorý bude LegalSync spravovať obchodné podmienky.</p></div>:<div className="mt-5 grid gap-4 md:grid-cols-2">{shops.map(shop=><article key={shop.id} role="button" tabIndex={0} onClick={()=>setSelectedShopId(shop.id)} onKeyDown={event=>{if(event.key==='Enter'||event.key===' ')setSelectedShopId(shop.id)}} className={`cursor-pointer rounded-2xl border bg-white p-5 shadow-sm transition-all hover:-translate-y-1 hover:shadow-lg ${selectedShopId===shop.id?'border-[#087f8c] ring-2 ring-[#087f8c]/15':'border-slate-200'}`}><div className="flex items-start justify-between gap-3"><div><h3 className="font-bold text-[#002b4e]">{shop.name}</h3><a href={shop.url} target="_blank" rel="noreferrer" onClick={event=>event.stopPropagation()} className="mt-1 flex items-center gap-1 text-sm text-[#087f8c] break-all">{shop.url}<ExternalLink size={13}/></a></div><span className="rounded-full bg-amber-50 px-3 py-1 text-xs font-bold text-amber-700">Čaká na nastavenie</span></div><div className="mt-4 flex items-center justify-between gap-3"><span className="text-sm text-slate-500">Platforma: <strong className="text-slate-700">{shop.platform}</strong></span><span className="text-sm font-bold text-orange-500">Zobraziť dokumenty</span></div></article>)}</div>}
      </section>
      <LegalSyncDocuments shops={shops} selectedShopId={selectedShopId}/>
      <section className="rounded-3xl bg-white p-6 border border-slate-200"><CheckCircle2 className="text-orange-500"/><h2 className="mt-3 text-xl font-black text-[#002b4e]">Cenová schéma</h2><p className="mt-2 text-sm text-slate-600">Prvý e-shop: <strong>12 € + DPH/mesiac</strong></p><p className="mt-1 text-sm text-slate-600">Každý ďalší e-shop: <strong>8 € + DPH/mesiac</strong></p><p className="mt-3 text-xs text-slate-400">Informatívne ceny. Predplatné zatiaľ nie je aktivované ani platené.</p></section>
    </main>
    {showShopForm&&<div className="fixed inset-0 z-50 bg-[#001a2e]/70 p-4 grid place-items-center"><form onSubmit={addShop} className="w-full max-w-md rounded-3xl bg-white p-6 shadow-2xl"><div className="flex justify-between"><h2 className="text-xl font-black text-[#002b4e]">Pridať e-shop</h2><button type="button" onClick={()=>setShowShopForm(false)}><X/></button></div><div className="mt-5 space-y-4"><Input light label="Názov e-shopu" value={shopForm.name} onChange={v=>setShopForm({...shopForm,name:v})}/><Input light label="URL e-shopu" type="text" value={shopForm.url} onChange={v=>setShopForm({...shopForm,url:v})}/><label className="block text-sm font-semibold text-slate-700">Platforma<select value={shopForm.platform} onChange={e=>setShopForm({...shopForm,platform:e.target.value})} className="mt-1.5 w-full rounded-xl border border-slate-300 p-3 outline-none focus:border-[#087f8c]"><option>Shoptet</option><option>WooCommerce</option><option>WordPress</option><option>Iná</option></select></label><p className="text-xs text-slate-400">Pridanie URL neznamená overenie vlastníctva domény.</p><button disabled={submitting} className="w-full rounded-xl bg-orange-500 py-3 font-bold text-white disabled:opacity-50">{submitting?<Loader2 className="mx-auto animate-spin"/>:'Uložiť e-shop'}</button></div></form></div>}
  </div>;
}

function Input({label,value,onChange,type='text',minLength,light=false,placeholder}:{label:string;value:string;onChange:(value:string)=>void;type?:string;minLength?:number;light?:boolean;placeholder?:string}) {
  return <label className={`block text-sm font-medium ${light?'text-slate-700':'ml-2 text-white/80'}`}>{label}<input required type={type} minLength={minLength} value={value} placeholder={placeholder} onChange={e=>onChange(e.target.value)} className={`mt-1.5 w-full rounded-xl border px-4 py-3 text-base font-medium outline-none transition-all ${light?'border-slate-300 bg-white text-slate-900 focus:border-[#087f8c]':'border-white/10 bg-white/5 text-white placeholder-white/40 focus:border-brand-orange/50 focus:ring-2 focus:ring-brand-orange/10'}`}/></label>;
}

function Consent({checked,onChange,children}:{checked:boolean;onChange:(checked:boolean)=>void;children:React.ReactNode}) {
  return <label className="flex cursor-pointer items-start gap-3 text-xs leading-relaxed text-white/60 hover:text-white/80"><span className="relative mt-0.5 grid h-5 w-5 shrink-0 place-items-center"><input type="checkbox" checked={checked} onChange={event=>onChange(event.target.checked)} className="peer h-5 w-5 appearance-none rounded border border-white/20 bg-white/5 checked:border-orange-500 checked:bg-orange-500"/><Check className="pointer-events-none absolute h-3 w-3 text-white opacity-0 peer-checked:opacity-100"/></span><span>{children}</span></label>;
}

function Notice({kind,children}:{kind:'success'|'error';children:React.ReactNode}) {
  return <div className={`rounded-xl border p-3 text-sm ${kind==='success'?'border-emerald-300/30 bg-emerald-500/10 text-emerald-700':'border-rose-300/40 bg-rose-500/10 text-rose-700'}`}>{children}</div>;
}
