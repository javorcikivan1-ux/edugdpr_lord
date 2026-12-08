import React, { useEffect, useMemo, useState } from 'react';
import { CheckCircle2, Download, Eye, FileText, Loader2 } from 'lucide-react';
import { supabase } from '../lib/supabase';

type Shop = { id: string; name: string };
type DocumentRow = { id: string; shop_id: string; title: string; current_published_version_id: string | null };
type Version = { id: string; document_id: string; version_number: number; content_html: string; change_summary: string; published_at: string | null };

const downloadDocument = (title: string, html: string, version: number) => {
  const file = `<!doctype html><html lang="sk"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>${title}</title><style>body{font:16px/1.65 Arial,sans-serif;max-width:900px;margin:40px auto;padding:0 24px;color:#172033}h1,h2,h3{color:#002b4e}</style></head><body>${html}</body></html>`;
  const url = URL.createObjectURL(new Blob([file], { type: 'text/html;charset=utf-8' }));
  const anchor = window.document.createElement('a');
  anchor.href = url; anchor.download = `${title.replace(/[^a-z0-9áäčďéíĺľňóôŕšťúýž]+/gi, '-').toLowerCase()}-v${version}.html`; anchor.click();
  URL.revokeObjectURL(url);
};

export default function LegalSyncDocuments({ shops, selectedShopId }: { shops: Shop[]; selectedShopId: string | null }) {
  const [documents, setDocuments] = useState<DocumentRow[]>([]);
  const [versions, setVersions] = useState<Version[]>([]);
  const [preview, setPreview] = useState<{ document: DocumentRow; version: Version } | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;
    const load = async () => {
      if (!shops.length) { setLoading(false); return; }
      setLoading(true); setError('');
      const shopIds = shops.map(shop => shop.id);
      const { data: documentData, error: documentError } = await supabase.from('legalsync_documents').select('id, shop_id, title, current_published_version_id').in('shop_id', shopIds);
      if (!active) return;
      if (documentError) {
        if (documentError.code !== '42P01' && documentError.code !== 'PGRST205') setError(documentError.message);
        setLoading(false); return;
      }
      const rows = documentData || [];
      setDocuments(rows);
      if (!rows.length) { setVersions([]); setLoading(false); return; }
      const { data: versionData, error: versionError } = await supabase.from('legalsync_document_versions').select('id, document_id, version_number, content_html, change_summary, published_at').in('document_id', rows.map(row => row.id)).eq('status', 'published').order('version_number', { ascending: false });
      if (!active) return;
      if (versionError) setError(versionError.message); else setVersions(versionData || []);
      setLoading(false);
    };
    void load();
    return () => { active = false; };
  }, [shops]);

  const effectiveShopId = selectedShopId || (shops.length === 1 ? shops[0].id : null);
  const cards = useMemo(() => documents.filter(document => !effectiveShopId || document.shop_id === effectiveShopId).map(document => ({
    document,
    shop: shops.find(shop => shop.id === document.shop_id),
    history: versions.filter(version => version.document_id === document.id),
    current: versions.find(version => version.id === document.current_published_version_id)
  })), [documents, versions, shops, effectiveShopId]);

  const selectedShop = shops.find(shop => shop.id === effectiveShopId);

  return <section>
    <div><h2 className="text-2xl font-black text-[#002b4e]">{selectedShop ? `Dokumenty – ${selectedShop.name}` : 'Dokumenty'}</h2><p className="mt-1 text-sm text-slate-500">{selectedShop ? 'Aktuálne dokumenty a história publikovaných zmien pre vybraný e-shop' : 'Vyberte e-shop, ktorého dokumenty chcete zobraziť'}</p></div>
    {error && <div className="mt-5 rounded-xl border border-rose-200 bg-rose-50 p-3 text-sm text-rose-700">{error}</div>}
    {loading ? <div className="mt-5 grid min-h-40 place-items-center rounded-3xl bg-white"><Loader2 className="animate-spin text-[#087f8c]"/></div> : !effectiveShopId ? <div className="mt-5 rounded-3xl border border-dashed border-slate-300 bg-white p-10 text-center"><ShoppingBagIcon/><h3 className="mt-3 font-bold text-[#002b4e]">Vyberte jeden z vašich e-shopov</h3><p className="mt-1 text-sm text-slate-500">Po kliknutí na e-shop sa zobrazia jeho dokumenty.</p></div> : cards.length ? <div className="mt-5 space-y-5">{cards.map(({ document, shop, history, current }) => <article key={document.id} className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm"><div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start"><div><p className="text-xs font-bold uppercase tracking-wider text-[#087f8c]">{shop?.name}</p><h3 className="mt-1 text-xl font-black text-[#002b4e]">{document.title}</h3>{current ? <p className="mt-2 text-sm text-slate-500">Aktuálna verzia {current.version_number} · {current.published_at ? new Date(current.published_at).toLocaleDateString('sk-SK') : ''}</p> : <p className="mt-2 text-sm text-slate-500">Dokument sa pripravuje.</p>}</div>{current && <div className="flex gap-2"><button onClick={() => setPreview({ document, version: current })} className="inline-flex items-center gap-2 rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-bold text-[#087f8c]"><Eye size={16}/> Zobraziť</button><button onClick={() => downloadDocument(document.title, current.content_html, current.version_number)} className="inline-flex items-center gap-2 rounded-xl bg-orange-500 px-4 py-2.5 text-sm font-bold text-white"><Download size={16}/> Stiahnuť</button></div>}</div>{history.length > 0 && <div className="mt-5 border-t border-slate-100 pt-5"><h4 className="text-sm font-black text-[#002b4e]">História zmien</h4><div className="mt-3 space-y-2">{history.map(version => <div key={version.id} className="flex flex-col justify-between gap-3 rounded-xl bg-slate-50 p-3 sm:flex-row sm:items-center"><div className="flex items-start gap-3"><CheckCircle2 className={`mt-0.5 shrink-0 ${version.id === document.current_published_version_id ? 'text-emerald-500' : 'text-slate-300'}`} size={17}/><div><p className="text-sm font-bold text-slate-700">Verzia {version.version_number}</p><p className="text-xs text-slate-500">{version.change_summary} · {version.published_at ? new Date(version.published_at).toLocaleDateString('sk-SK') : ''}</p></div></div><div className="flex gap-2"><button onClick={() => setPreview({ document, version })} className="text-xs font-bold text-[#087f8c]">Zobraziť</button><button onClick={() => downloadDocument(document.title, version.content_html, version.version_number)} className="text-xs font-bold text-orange-500">Stiahnuť</button></div></div>)}</div></div>}</article>)}</div> : <div className="mt-5 rounded-3xl border border-dashed border-slate-300 bg-white p-10 text-center"><FileText className="mx-auto text-slate-300" size={42}/><h3 className="mt-3 font-bold text-[#002b4e]">Dokumenty sa pripravujú</h3><p className="mt-1 text-sm text-slate-500">Publikované obchodné podmienky sa zobrazia pri tomto e-shope.</p></div>}
    {preview && <div className="fixed inset-0 z-50 grid place-items-center bg-[#001a2e]/80 p-4"><div className="flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-3xl bg-white shadow-2xl"><div className="flex items-center justify-between border-b px-6 py-4"><div><strong className="text-[#002b4e]">{preview.document.title} · verzia {preview.version.version_number}</strong><p className="text-xs text-slate-400">{preview.version.change_summary}</p></div><button onClick={() => setPreview(null)} className="rounded-lg px-3 py-2 text-sm font-bold text-slate-500">Zavrieť</button></div><iframe title="Dokument" sandbox="" srcDoc={`<!doctype html><html><head><meta charset="utf-8"><style>body{font:16px/1.65 Arial,sans-serif;max-width:850px;margin:32px auto;padding:0 24px;color:#172033}h1,h2,h3{color:#002b4e}</style></head><body>${preview.version.content_html}</body></html>`} className="min-h-[65vh] w-full bg-white"/></div></div>}
  </section>;
}

function ShoppingBagIcon() {
  return <div className="mx-auto grid h-12 w-12 place-items-center rounded-2xl bg-[#087f8c]/10 text-[#087f8c]"><FileText size={24}/></div>;
}
