import React, { useEffect, useMemo, useState } from 'react';
import { CheckCircle2, Download, Eye, FileText, Loader2, Pencil, Plus } from 'lucide-react';
import { supabase } from '../lib/supabase';

type Shop = { id: string; name: string; url: string };
type DocumentRow = { id: string; shop_id: string; title: string; current_published_version_id: string | null };
type Version = { id: string; document_id: string; version_number: number; content_html: string; change_summary: string; status: 'draft' | 'published'; created_at: string; updated_at: string; published_at: string | null };

const formatDate = (value: string | null) => value ? new Date(value).toLocaleString('sk-SK') : '—';

const downloadDocument = (title: string, html: string, version: number) => {
  const file = `<!doctype html><html lang="sk"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>${title}</title><style>body{font:16px/1.65 Arial,sans-serif;max-width:900px;margin:40px auto;padding:0 24px;color:#172033}h1,h2,h3{color:#002b4e}</style></head><body>${html}</body></html>`;
  const url = URL.createObjectURL(new Blob([file], { type: 'text/html;charset=utf-8' }));
  const anchor = window.document.createElement('a');
  anchor.href = url;
  anchor.download = `${title.replace(/[^a-z0-9áäčďéíĺľňóôŕšťúýž]+/gi, '-').toLowerCase()}-v${version}.html`;
  anchor.click();
  URL.revokeObjectURL(url);
};

export default function LegalSyncDocumentsAdmin({ shops }: { shops: Shop[] }) {
  const [shopId, setShopId] = useState(shops[0]?.id || '');
  const [document, setDocument] = useState<DocumentRow | null>(null);
  const [versions, setVersions] = useState<Version[]>([]);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [title, setTitle] = useState('Všeobecné obchodné podmienky');
  const [summary, setSummary] = useState('Prvá verzia dokumentu');
  const [content, setContent] = useState('<h1>Všeobecné obchodné podmienky</h1>\n<p>Sem vložte obsah dokumentu.</p>');
  const [preview, setPreview] = useState<Version | null>(null);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const selectedShop = useMemo(() => shops.find(shop => shop.id === shopId), [shops, shopId]);

  const loadDocument = async (selectedShopId = shopId) => {
    if (!selectedShopId) return;
    setLoading(true); setError('');
    const { data: documentData, error: documentError } = await supabase.from('legalsync_documents').select('id, shop_id, title, current_published_version_id').eq('shop_id', selectedShopId).maybeSingle();
    if (documentError) {
      setError(documentError.code === '42P01' || documentError.code === 'PGRST205' ? 'Najprv aplikujte legalsync_phase3_documents.sql v Supabase.' : documentError.message);
      setDocument(null); setVersions([]); setLoading(false); return;
    }
    setDocument(documentData);
    setTitle(documentData?.title || 'Všeobecné obchodné podmienky');
    if (documentData) {
      const { data, error: versionsError } = await supabase.from('legalsync_document_versions').select('id, document_id, version_number, content_html, change_summary, status, created_at, updated_at, published_at').eq('document_id', documentData.id).order('version_number', { ascending: false });
      if (versionsError) setError(versionsError.message); else setVersions((data || []) as Version[]);
    } else setVersions([]);
    setLoading(false);
  };

  useEffect(() => { if (shopId) void loadDocument(shopId); }, [shopId]);

  const resetEditor = () => {
    setEditingId(null);
    setContent('<h1>Všeobecné obchodné podmienky</h1>\n<p>Sem vložte obsah dokumentu.</p>');
    setSummary(document ? 'Aktualizácia obchodných podmienok' : 'Prvá verzia dokumentu');
  };

  const saveDraft = async (event: React.FormEvent) => {
    event.preventDefault(); if (!shopId) return;
    setSaving(true); setError(''); setMessage('');
    const { error: saveError } = await supabase.rpc('legalsync_save_document_version', {
      p_shop_id: shopId,
      p_title: title.trim(),
      p_content_html: content,
      p_change_summary: summary.trim(),
      p_version_id: editingId
    });
    if (saveError) setError(saveError.message);
    else { setMessage(editingId ? 'Koncept bol aktualizovaný.' : 'Nový koncept bol uložený.'); resetEditor(); await loadDocument(shopId); }
    setSaving(false);
  };

  const editDraft = (version: Version) => {
    setEditingId(version.id); setContent(version.content_html); setSummary(version.change_summary); setMessage(''); setError('');
  };

  const publish = async (version: Version) => {
    if (!window.confirm(`Publikovať verziu ${version.version_number}? Klient ju následne uvidí v histórii.`)) return;
    setSaving(true); setError(''); setMessage('');
    const { error: publishError } = await supabase.rpc('legalsync_publish_document_version', { p_version_id: version.id });
    if (publishError) setError(publishError.message);
    else { setMessage(`Verzia ${version.version_number} bola publikovaná.`); await loadDocument(shopId); }
    setSaving(false);
  };

  if (!shops.length) return <section className="mt-6 rounded-3xl border border-slate-200 bg-white p-6"><FileText className="text-orange-500"/><h2 className="mt-3 text-xl font-black text-[#002b4e]">Správa VOP</h2><p className="mt-2 text-sm text-slate-500">Klient musí najprv pridať e-shop.</p></section>;

  return <section className="mt-6 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
    <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end"><div><h2 className="text-xl font-black text-[#002b4e]">Správa VOP</h2><p className="mt-1 text-sm text-slate-500">Koncepty vidíte iba vy. Klient uvidí až publikované verzie.</p></div><label className="text-sm font-bold text-slate-600">E-shop<select value={shopId} onChange={event => { setShopId(event.target.value); setMessage(''); resetEditor(); }} className="ml-2 rounded-xl border border-slate-300 bg-white px-3 py-2 outline-none focus:border-[#087f8c]">{shops.map(shop => <option key={shop.id} value={shop.id}>{shop.name}</option>)}</select></label></div>
    {message && <div className="mt-5 rounded-xl border border-emerald-200 bg-emerald-50 p-3 text-sm text-emerald-700">{message}</div>}
    {error && <div className="mt-5 rounded-xl border border-rose-200 bg-rose-50 p-3 text-sm text-rose-700">{error}</div>}
    {loading ? <div className="grid min-h-52 place-items-center"><Loader2 className="animate-spin text-[#087f8c]"/></div> : <div className="mt-6 grid gap-6 xl:grid-cols-[1.1fr_.9fr]">
      <form onSubmit={saveDraft} className="rounded-2xl border border-slate-200 p-5"><p className="text-xs font-bold uppercase tracking-wider text-orange-500">{selectedShop?.name}</p><h3 className="mt-1 text-lg font-black text-[#002b4e]">{editingId ? 'Upraviť koncept' : 'Nová verzia'}</h3><label className="mt-4 block text-sm font-bold text-slate-700">Názov dokumentu<input required value={title} onChange={event => setTitle(event.target.value)} className="mt-1.5 w-full rounded-xl border border-slate-300 p-3 outline-none focus:border-[#087f8c]"/></label><label className="mt-4 block text-sm font-bold text-slate-700">Popis zmien<input required maxLength={500} value={summary} onChange={event => setSummary(event.target.value)} className="mt-1.5 w-full rounded-xl border border-slate-300 p-3 outline-none focus:border-[#087f8c]"/></label><label className="mt-4 block text-sm font-bold text-slate-700">Obsah dokumentu<textarea required rows={16} value={content} onChange={event => setContent(event.target.value)} className="mt-1.5 w-full rounded-xl border border-slate-300 p-3 font-mono text-sm outline-none focus:border-[#087f8c]"/></label><p className="mt-2 text-xs text-slate-400">Obsah môže používať základné HTML formátovanie.</p><div className="mt-4 flex flex-wrap gap-2"><button disabled={saving} className="inline-flex items-center gap-2 rounded-xl bg-[#087f8c] px-5 py-3 font-bold text-white disabled:opacity-50">{saving ? <Loader2 className="animate-spin" size={17}/> : editingId ? <Pencil size={17}/> : <Plus size={17}/>} {editingId ? 'Uložiť zmeny' : 'Uložiť koncept'}</button>{editingId && <button type="button" onClick={resetEditor} className="rounded-xl border border-slate-300 px-4 py-3 font-bold text-slate-600">Zrušiť úpravu</button>}</div></form>
      <div><h3 className="text-lg font-black text-[#002b4e]">História verzií</h3><div className="mt-3 space-y-3">{versions.length ? versions.map(version => <article key={version.id} className="rounded-2xl border border-slate-200 p-4"><div className="flex items-start justify-between gap-3"><div><div className="flex items-center gap-2"><strong className="text-[#002b4e]">Verzia {version.version_number}</strong><span className={`rounded-full px-2.5 py-1 text-[11px] font-bold ${version.status === 'published' ? 'bg-emerald-50 text-emerald-700' : 'bg-amber-50 text-amber-700'}`}>{version.status === 'published' ? 'Publikovaná' : 'Koncept'}</span></div><p className="mt-2 text-sm text-slate-600">{version.change_summary}</p><p className="mt-1 text-xs text-slate-400">{version.status === 'published' ? formatDate(version.published_at) : formatDate(version.updated_at)}</p></div>{document?.current_published_version_id === version.id && <CheckCircle2 className="shrink-0 text-emerald-500" size={20}/>}</div><div className="mt-4 flex flex-wrap gap-2"><button type="button" onClick={() => setPreview(version)} className="inline-flex items-center gap-1.5 rounded-lg border px-3 py-2 text-xs font-bold text-slate-600"><Eye size={14}/> Náhľad</button><button type="button" onClick={() => downloadDocument(document?.title || title, version.content_html, version.version_number)} className="inline-flex items-center gap-1.5 rounded-lg border px-3 py-2 text-xs font-bold text-slate-600"><Download size={14}/> Stiahnuť</button>{version.status === 'draft' && <><button type="button" onClick={() => editDraft(version)} className="inline-flex items-center gap-1.5 rounded-lg border px-3 py-2 text-xs font-bold text-[#087f8c]"><Pencil size={14}/> Upraviť</button><button type="button" disabled={saving} onClick={() => void publish(version)} className="inline-flex items-center gap-1.5 rounded-lg bg-orange-500 px-3 py-2 text-xs font-bold text-white disabled:opacity-50"><CheckCircle2 size={14}/> Publikovať</button></>}</div></article>) : <div className="rounded-2xl border border-dashed border-slate-300 p-8 text-center text-sm text-slate-500">Žiadne verzie.</div>}</div></div>
    </div>}
    {preview && <div className="fixed inset-0 z-50 grid place-items-center bg-[#001a2e]/80 p-4"><div className="flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-3xl bg-white shadow-2xl"><div className="flex items-center justify-between border-b px-6 py-4"><div><strong className="text-[#002b4e]">Náhľad verzie {preview.version_number}</strong><p className="text-xs text-slate-400">{preview.change_summary}</p></div><button onClick={() => setPreview(null)} className="rounded-lg px-3 py-2 text-sm font-bold text-slate-500">Zavrieť</button></div><iframe title="Náhľad dokumentu" sandbox="" srcDoc={`<!doctype html><html><head><meta charset="utf-8"><style>body{font:16px/1.65 Arial,sans-serif;max-width:850px;margin:32px auto;padding:0 24px;color:#172033}h1,h2,h3{color:#002b4e}</style></head><body>${preview.content_html}</body></html>`} className="min-h-[65vh] w-full bg-white"/></div></div>}
  </section>;
}
