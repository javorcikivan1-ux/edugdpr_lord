import React, { useEffect, useMemo, useState } from 'react';
import { ArrowLeft, Building2, FileText, Loader2, LogOut, RefreshCw, ShieldAlert, ShoppingBag } from 'lucide-react';
import { supabase } from '../lib/supabase';
import LegalSyncDocumentsAdmin from './LegalSyncDocumentsAdmin';

type Account = {
  id: string;
  company_name: string;
  ico: string;
  contact_name: string;
  created_at: string;
};

type Shop = {
  id: string;
  account_id: string;
  name: string;
  url: string;
  platform: string;
  status: string;
  created_at: string;
};

const statusLabel = (status: string) => status === 'pending_setup' ? 'Čaká na nastavenie' : status;

export default function LegalSyncAdmin() {
  const [loading, setLoading] = useState(true);
  const [authorized, setAuthorized] = useState(false);
  const [accounts, setAccounts] = useState<Account[]>([]);
  const [shops, setShops] = useState<Shop[]>([]);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [error, setError] = useState('');

  const loadAdmin = async () => {
    setLoading(true);
    setError('');

    const { data: sessionData, error: sessionError } = await supabase.auth.getSession();
    const authUser = sessionData.session?.user;
    if (sessionError || !authUser) {
      setAuthorized(false);
      setError('Pre vstup do administrácie sa najprv prihláste do LegalSync.');
      setLoading(false);
      return;
    }

    const { data: admin, error: adminError } = await supabase
      .from('legalsync_admins')
      .select('user_id')
      .eq('user_id', authUser.id)
      .maybeSingle();

    if (adminError) {
      setAuthorized(false);
      setError(adminError.code === '42P01' || adminError.code === 'PGRST205'
        ? 'Administrácia čaká na aplikovanie SQL patchu v Supabase.'
        : 'Administrátorské oprávnenie sa nepodarilo overiť.');
      setLoading(false);
      return;
    }

    if (!admin) {
      setAuthorized(false);
      setError('Tento účet nemá oprávnenie správcu LegalSync.');
      setLoading(false);
      return;
    }

    setAuthorized(true);
    const [accountsResult, shopsResult] = await Promise.all([
      supabase.from('legalsync_accounts').select('id, company_name, ico, contact_name, created_at').order('created_at', { ascending: false }),
      supabase.from('legalsync_shops').select('id, account_id, name, url, platform, status, created_at').order('created_at', { ascending: true })
    ]);

    if (accountsResult.error || shopsResult.error) {
      setError(accountsResult.error?.message || shopsResult.error?.message || 'Klientov sa nepodarilo načítať.');
    } else {
      setAccounts(accountsResult.data || []);
      setShops(shopsResult.data || []);
    }
    setLoading(false);
  };

  useEffect(() => { void loadAdmin(); }, []);

  const selected = accounts.find(account => account.id === selectedId) || null;
  const selectedShops = useMemo(
    () => selected ? shops.filter(shop => shop.account_id === selected.id) : [],
    [selected, shops]
  );

  if (loading) return <div className="min-h-screen bg-[#f4f8fb] grid place-items-center"><Loader2 className="animate-spin text-[#087f8c]" size={42}/></div>;

  if (!authorized) return <div className="min-h-screen bg-[#f4f8fb] grid place-items-center p-4"><div className="w-full max-w-lg rounded-3xl border border-slate-200 bg-white p-8 text-center shadow-xl"><ShieldAlert className="mx-auto text-orange-500" size={44}/><h1 className="mt-4 text-2xl font-black text-[#002b4e]">Administrácia LegalSync</h1><p className="mt-3 text-sm text-slate-600">{error}</p><a href="/legalsync" className="mt-6 inline-flex rounded-xl bg-[#087f8c] px-5 py-3 font-bold text-white">Prejsť na LegalSync</a></div></div>;

  return <div className="min-h-screen bg-[#f4f8fb] text-slate-800">
    <header className="bg-gradient-to-r from-[#002b4e] to-[#087f8c] text-white"><div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-4"><div className="flex items-center gap-4"><div className="rounded-xl bg-white px-3 py-2"><img src="/legalsync-logo.png" alt="LegalSync" className="h-9 w-auto max-w-[180px] object-contain"/></div><div className="hidden sm:block text-sm text-white/60">Administrácia</div></div><div className="flex gap-2"><button onClick={() => void loadAdmin()} className="rounded-xl border border-white/15 p-2.5 hover:bg-white/10" aria-label="Obnoviť"><RefreshCw size={18}/></button><button onClick={() => supabase.auth.signOut().then(() => window.location.assign('/legalsync'))} className="flex items-center gap-2 rounded-xl border border-white/15 px-4 py-2 text-sm hover:bg-white/10"><LogOut size={16}/> Odhlásiť</button></div></div></header>
    <main className="mx-auto max-w-6xl px-5 py-8">
      {error && <div className="mb-5 rounded-xl border border-rose-200 bg-rose-50 p-3 text-sm text-rose-700">{error}</div>}
      {selected ? <>
        <button onClick={() => setSelectedId(null)} className="mb-5 flex items-center gap-2 text-sm font-bold text-[#087f8c]"><ArrowLeft size={17}/> Späť na klientov</button>
        <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm"><div className="flex items-start gap-3"><Building2 className="text-[#087f8c]"/><div><h1 className="text-2xl font-black text-[#002b4e]">{selected.company_name}</h1><p className="mt-1 text-sm text-slate-500">IČO: {selected.ico} · Kontakt: {selected.contact_name}</p><p className="mt-1 text-xs text-slate-400">Registrácia: {new Date(selected.created_at).toLocaleDateString('sk-SK')}</p></div></div></section>
        <section className="mt-6"><h2 className="text-xl font-black text-[#002b4e]">E-shopy klienta</h2><div className="mt-4 grid gap-4 md:grid-cols-2">{selectedShops.length ? selectedShops.map(shop => <article key={shop.id} className="rounded-2xl border border-slate-200 bg-white p-5"><div className="flex items-start justify-between gap-3"><div><h3 className="font-bold text-[#002b4e]">{shop.name}</h3><a href={shop.url} target="_blank" rel="noreferrer" className="mt-1 block break-all text-sm text-[#087f8c]">{shop.url}</a></div><span className="rounded-full bg-amber-50 px-3 py-1 text-xs font-bold text-amber-700">{statusLabel(shop.status)}</span></div><p className="mt-4 text-sm text-slate-500">Platforma: <strong>{shop.platform}</strong></p></article>) : <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-8 text-center text-sm text-slate-500">Klient zatiaľ nemá e-shop.</div>}</div></section>
        <LegalSyncDocumentsAdmin shops={selectedShops}/>
      </> : <section><h1 className="text-2xl font-black text-[#002b4e]">Klienti LegalSync</h1><p className="mt-1 text-sm text-slate-500">Prehľad registrovaných prevádzkovateľov</p><div className="mt-5 overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm"><div className="hidden grid-cols-[2fr_1fr_1fr_1fr] gap-4 border-b bg-slate-50 px-5 py-3 text-xs font-bold uppercase tracking-wide text-slate-500 md:grid"><span>Spoločnosť</span><span>IČO</span><span>E-shopy</span><span>Registrácia</span></div>{accounts.length ? accounts.map(account => <button key={account.id} onClick={() => setSelectedId(account.id)} className="grid w-full gap-2 border-b px-5 py-4 text-left last:border-0 hover:bg-slate-50 md:grid-cols-[2fr_1fr_1fr_1fr] md:items-center"><span><strong className="block text-[#002b4e]">{account.company_name}</strong><small className="text-slate-400">{account.contact_name}</small></span><span className="text-sm text-slate-600"><span className="md:hidden">IČO: </span>{account.ico}</span><span className="flex items-center gap-2 text-sm text-slate-600"><ShoppingBag size={15}/>{shops.filter(shop => shop.account_id === account.id).length}</span><span className="text-sm text-slate-500">{new Date(account.created_at).toLocaleDateString('sk-SK')}</span></button>) : <div className="p-10 text-center text-sm text-slate-500">Zatiaľ nie sú zaregistrovaní žiadni klienti.</div>}</div></section>}
    </main>
  </div>;
}
