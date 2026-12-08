import { ServiceMenuLabel } from '../common/ServiceMenuLabel';
import React, { useState, useEffect, useRef } from 'react';
import { useFormSpotlight } from '../lib/useFormSpotlight';
import { 
  ShieldCheck, 
  CalendarDays,
  Phone, 
  Mail, 
  ChevronRight, 
  CheckCircle2, 
  FileText, 
  ArrowLeft, 
  Send, 
  LogIn, 
  ChevronDown, 
  X, 
  Menu, 
  Zap, 
  AlertCircle, 
  Search,
  RefreshCw,
  MousePointer2,
  Building2,
  Info,
  ShieldAlert,
  ArrowUpRight,
  HandCoins,
  FileSignature,
  Scale,
  TrendingUp,
  Ban,
  Home,
  Target,
  Banknote,
  Dice1,
  Dice6,
} from 'lucide-react';
import { COMMON_NAV_LINKS, NAV_CSS_CLASSES, AUTH_BUTTON_TEXT, NAV_FONT_FAMILY } from '../common/navigation';
import CookieConsent from './CookieConsent';
import { MarketingFooter } from './MarketingFooter';

const LOGO_WHITE = "/biele.png";
const LOGO_BLUE = "/landing.png";
const LOGO_MOBIL = "/mobilemenu.png";

interface NavItem {
  name: string;
  href?: string;
  type: 'link' | 'dropdown';
  active?: boolean;
  action?: () => void;
  items?: { name: string; href?: string; action?: () => void; active?: boolean }[];
}

const SlidingHeaderAML: React.FC = () => {
  const headerRef = useRef<HTMLHeadingElement>(null);
  const [isPulsing, setIsPulsing] = useState(false);

  useEffect(() => {
    const gsap = (window as any).gsap;
    if (!headerRef.current || !gsap) return;

    gsap.fromTo(headerRef.current, 
      { 
        x: -300, 
        opacity: 0 
      }, 
      { 
        x: 0, 
        opacity: 1, 
        duration: 1.2, 
        ease: "power3.out",
        scrollTrigger: {
          trigger: headerRef.current,
          start: "top 95%",
        }
      }
    );
  }, []);

  useEffect(() => {
    let intervalId: number | undefined;
    let stopPulseTimeoutId: number | undefined;

    const triggerPulse = () => {
      setIsPulsing(false);
      requestAnimationFrame(() => setIsPulsing(true));
      if (stopPulseTimeoutId) window.clearTimeout(stopPulseTimeoutId);
      stopPulseTimeoutId = window.setTimeout(() => setIsPulsing(false), 800);
    };

    const startTimeoutId = window.setTimeout(() => {
      triggerPulse();
      intervalId = window.setInterval(triggerPulse, 3000);
    }, 3000);

    return () => {
      window.clearTimeout(startTimeoutId);
      if (intervalId) window.clearInterval(intervalId);
      if (stopPulseTimeoutId) window.clearTimeout(stopPulseTimeoutId);
    };
  }, []);

  return (
    <div className="w-full space-y-3 overflow-hidden py-2">
      <style>{`@keyframes vopPulse { 0%, 100% { transform: scale(1); filter: brightness(1); } 50% { transform: scale(1.06); filter: brightness(1.05); } }`}</style>
      <p className="flex items-center justify-center gap-3 text-center text-xs font-bold uppercase tracking-[.19em] text-slate-600 sm:gap-4 sm:text-sm">
        <span aria-hidden="true" className="h-px w-8 shrink-0 bg-brand-orange sm:w-16" />
        Ako prebieha spolupráca
        <span aria-hidden="true" className="h-px w-8 shrink-0 bg-brand-orange sm:w-16" />
      </p>
      <h2 
        ref={headerRef}
        className="text-3xl md:text-5xl font-extrabold font-sans text-[#002b4e] tracking-tighter text-center"
      >
        <span className="text-brand-orange inline-block" style={isPulsing ? { animation: 'vopPulse 800ms ease-in-out 1' } : undefined}>4 kroky</span> k Vášmu AML
        </h2>
    </div>
  );
};

export const AMLView: React.FC<{ 
  onBack: () => void, 
  onNavigate: (view: string, path: string) => void,
  onAuth: () => void,
  onRegister: () => void
}> = ({ onBack, onNavigate, onAuth, onRegister }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    nazov: '',
    ico: '',
    email: '',
    telefon: '',
    podnikatelska_cinnost: '',
    message: '',
    website: ''
  });
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const amlNoticeRef = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const notice = amlNoticeRef.current;
    if (notice && !notice.open) notice.showModal();
  }, []);
  const particlesInitRef = useRef(false);

  useEffect(() => {
    setIsLoaded(true);
    window.scrollTo(0, 0);
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', handleScroll);

    if (!particlesInitRef.current && (window as any).tsParticles) {
      const headerConfig = {
        fullScreen: { enable: false },
        fpsLimit: 60,
        interactivity: {
          events: { onHover: { enable: true, mode: "repulse" }, resize: true },
          modes: { repulse: { distance: 100, duration: 0.4 } }
        },
        particles: {
          color: { value: ["#ffffff", "#F7941D"] },
          links: { color: "#ffffff", distance: 120, enable: true, opacity: 0.15, width: 1 },
          move: { enable: true, speed: 0.8, direction: "none", outModes: { default: "bounce" } },
          number: { density: { enable: true, area: 800 }, value: 150 },
          opacity: { value: 0.5 },
          shape: { type: "circle" },
          size: { value: { min: 1, max: 2.5 } }
        },
        detectRetina: true
      };

      const darkZoneConfig = {
        fullScreen: { enable: false },
        fpsLimit: 60,
        particles: {
          color: { value: ["#ffffff", "#F7941D"] },
          links: { color: "#ffffff", distance: 130, enable: true, opacity: 0.1, width: 1 },
          move: { enable: true, speed: 0.6, direction: "none", outModes: { default: "bounce" } },
          number: { density: { enable: true, area: 1000 }, value: 25 },
          opacity: { value: 0.3 },
          shape: { type: "circle" },
          size: { value: { min: 1, max: 2 } }
        },
        detectRetina: true
      };

      (window as any).tsParticles.load("aml-nav-particles", headerConfig);
      (window as any).tsParticles.load("aml-dark-zone-particles", darkZoneConfig);
      particlesInitRef.current = true;
    }
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ 
      ...prev, 
      [name]: value || ''
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus('idle');

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({ ...formData, source: 'aml', gdprConsent: true })
      });

      if (response.ok) {
        setSubmitStatus('success');
        setFormData({
          nazov: '',
          ico: '',
          email: '',
          telefon: '',
          podnikatelska_cinnost: '',
          message: '',
          website: ''
        });
      } else {
        throw new Error('Nepodarilo sa odoslať formulár');
      }
    } catch (error) {
      setSubmitStatus('error');
      console.error('Form submission error:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const spotlightForm = useFormSpotlight('aml-consultation-card');
  const scrollToForm = () => {
    const el = document.getElementById('aml-formular');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const navLinks = COMMON_NAV_LINKS.WITH_HREF(onNavigate, onRegister, 'aml');

  return (
    <div className="marketing-page min-h-screen bg-white font-sans overflow-x-hidden selection:bg-brand-orange/30 text-left">
      
      <div className={`fixed inset-x-0 z-[2000] flex justify-center transition-all duration-700 ${scrolled ? 'lg:top-4 lg:px-6 top-0 px-0' : 'top-0 px-0'}`}>
        <nav className={`w-full transition-all duration-700 relative overflow-visible ${
            scrolled 
              ? 'lg:bg-white/95 lg:backdrop-blur-md lg:max-w-[95%] lg:h-16 lg:rounded-full lg:shadow-[0_20px_50px_rgba(0,0,0,0.12)] lg:border lg:border-slate-100 bg-[#002b4e] h-16 border-b border-white/5' 
              : 'w-full lg:h-24 h-16 border-b border-white/10 bg-[#002b4e]/25 backdrop-blur-md shadow-[0_10px_35px_rgba(0,20,38,0.08)]'
          }`}>
          <div className={`absolute inset-0 z-0 pointer-events-none transition-opacity duration-700 ${scrolled ? 'opacity-0' : 'opacity-100'}`}>
            <div id="aml-nav-particles" className="w-full h-full"></div>
          </div>
          <div className={`mx-auto h-full flex items-center justify-between px-10 relative z-10 transition-all duration-700 ${scrolled ? 'max-w-full' : 'max-w-7xl'}`}>
            {/* Logo Section */}
            <div className="flex items-center group cursor-pointer" onClick={onBack}>
              <div className="flex items-center justify-center transition-all duration-500 overflow-hidden">
                {/* Desktop logo - always visible */}
                <img 
                  src={scrolled ? LOGO_BLUE : LOGO_WHITE} 
                  alt="Lord's Benison" 
                  className={`w-auto object-contain transition-all duration-500 hidden lg:block ${scrolled ? 'h-10' : 'h-14'}`} 
                />
                {/* Mobile logo - always visible */}
                <img 
                  src={LOGO_MOBIL} 
                  alt="Lord's Benison" 
                  style={{
                    border: 'none',
                    outline: 'none',
                    boxShadow: 'none',
                    borderRadius: '0',
                    padding: '0',
                    margin: '0'
                  }}
                  className="w-auto object-contain transition-all duration-300 lg:hidden h-14" 
                />
              </div>
            </div>
            <div className="hidden lg:flex items-center gap-8">
              {navLinks.map(link => (
                <div key={link.name} className="relative group/parent">
                  {link.type === 'dropdown' ? (
                    <button className={`${NAV_CSS_CLASSES.DESKTOP_BUTTON} ${scrolled ? 'text-brand-navy hover:text-brand-orange' : 'text-white/90 hover:text-brand-orange'}`} style={{ fontFamily: NAV_FONT_FAMILY }}>
                      {link.name} <ChevronDown size={14} className="group-hover/parent:rotate-180 transition-transform" />
                    </button>
                  ) : (
                    <a href={link.href} onClick={(e) => { if(link.action) { e.preventDefault(); link.action(); } }} className={`${NAV_CSS_CLASSES.DESKTOP_LINK} ${link.active ? 'text-brand-orange' : (scrolled ? 'text-brand-navy hover:text-brand-orange' : 'text-white/90 hover:text-white')}`} style={{ fontFamily: NAV_FONT_FAMILY }}>
                      {link.name === 'Platforma Complyo' ? (
                        <>
                          <span style={{ textTransform: 'none' }}>PLATFORMA</span>&nbsp;<span className="text-brand-orange italic text-base" style={{ textTransform: 'none' }}>Complyo</span>
                        </>
                      ) : (
                        link.name
                      )}
                      <span className={`absolute bottom-0 left-0 h-0.5 bg-brand-orange transition-all duration-300 ${link.active ? 'w-full' : 'w-0 group-hover/nav:w-full'}`}></span>
                    </a>
                  )}
                  {link.type === 'dropdown' && (
                    <div className="absolute top-full left-0 pt-4 opacity-0 translate-y-2 pointer-events-none group-hover/parent:opacity-100 group-hover/parent:translate-y-0 group-hover/parent:pointer-events-auto transition-all duration-300 z-[2001]">
                      <div className="bg-white rounded-2xl shadow-2xl border border-slate-100 p-4 min-w-[240px] flex flex-col gap-1 overflow-hidden">
                        {link.items?.map(item => (
                          <a key={item.name} href={item.href || '#'} onClick={(e) => { if(item.action) { e.preventDefault(); item.action(); } }} className={NAV_CSS_CLASSES.DROPDOWN_ITEM} style={{ fontFamily: NAV_FONT_FAMILY }}>
                            <ServiceMenuLabel item={item} />
                          </a>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              ))}
              <button onClick={onAuth} className={`${NAV_CSS_CLASSES.DESKTOP_AUTH_BUTTON} ${scrolled ? 'shadow-orange-500/25' : 'shadow-black/20'}`} style={{ fontFamily: NAV_FONT_FAMILY }}>
                <LogIn size={14} /> {AUTH_BUTTON_TEXT}
              </button>
            </div>
            {/* Mobile Toggle Button */}
          <button className={`lg:hidden p-2 transition-colors text-white`} onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
            {mobileMenuOpen ? <X size={26} /> : <Menu size={26} />}
          </button>
          </div>
        </nav>
      </div>

      {/* Mobile Menu */}
      <div className={`lg:hidden fixed inset-0 z-[1999] transition-all duration-500 ${mobileMenuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}>
        <div className="absolute inset-0 bg-gradient-to-br from-[#002b4e] via-[#003d6d] to-[#002b4e]">
          <div className="flex flex-col h-full p-6 pt-24 gap-8 overflow-y-auto">

            {/* Navigation Links */}
            <div className="space-y-2">
              {navLinks.map(link => (
                <div key={link.name}>
                  {link.type === 'dropdown' ? (
                    <div className="bg-white/5 backdrop-blur-md rounded-2xl p-4 border border-white/10">
                      <div className="flex items-center justify-between mb-3">
                        <span className="text-base font-bold text-brand-orange">{link.name}</span>
                        <ChevronDown size={20} className="text-white/60" />
                      </div>
                      <div className="space-y-3">
                        {link.items?.map(item => (
                          <a 
                            key={item.name} 
                            href={item.href || '#'} 
                            onClick={(e) => { 
                              if(item.action) { e.preventDefault(); item.action(); } 
                              setMobileMenuOpen(false); 
                            }} 
                            className="block w-full text-left px-3 py-2 text-white/80 hover:text-white hover:bg-white/10 rounded-xl transition-all cursor-pointer text-sm"
                          >
                            <ServiceMenuLabel item={item} />
                          </a>
                        ))}
                      </div>
                    </div>
                  ) : (
                    <a 
                      key={link.name} 
                      href={link.href || '#'} 
                      onClick={(e) => { 
                        if(link.action) { e.preventDefault(); link.action(); }
                        else { setMobileMenuOpen(false); }
                      }}
                      className="block w-full bg-white/5 backdrop-blur-md rounded-2xl px-5 py-3 text-base font-semibold text-white/90 hover:text-white hover:bg-white/10 border border-white/10 transition-all cursor-pointer"
                      style={{ fontFamily: NAV_FONT_FAMILY }}
                    >
                      {link.name === 'Platforma Complyo' ? (
                        <>
                          Platforma&nbsp;<span className="text-brand-orange italic text-base">Complyo</span>
                        </>
                      ) : (
                        link.name
                      )}
                    </a>
                  )}
                </div>
              ))}
            </div>

            {/* Auth Button */}
            <div className="mt-auto pt-8">
              <button 
                onClick={() => { onAuth(); setMobileMenuOpen(false); }}
                className="w-full bg-gradient-to-r from-brand-orange to-orange-600 text-white py-4 rounded-2xl font-bold uppercase text-sm tracking-widest shadow-2xl flex items-center justify-center gap-3 hover:from-orange-600 hover:to-brand-orange transition-all"
              >
                <LogIn size={20} /> {AUTH_BUTTON_TEXT}
              </button>
            </div>
          </div>
        </div>
      </div>

          <dialog ref={amlNoticeRef} aria-labelledby="aml-notice-title" className="m-auto max-h-[90dvh] w-[calc(100%_-_2rem)] max-w-xl overflow-y-auto rounded-3xl border border-white/15 bg-white p-0 shadow-2xl backdrop:bg-[#001d35]/65 backdrop:backdrop-blur-sm">
            <div className="relative overflow-hidden bg-gradient-to-br from-[#001d35] via-[#002b4e] to-[#075274] px-6 pb-7 pt-7 text-white sm:px-8">
            <div aria-hidden="true" className="pointer-events-none absolute -right-20 -top-24 h-72 w-72 rounded-full border-[28px] border-white/5 ring-1 ring-white/10" />
            <button
              type="button"
              onClick={() => amlNoticeRef.current?.close()}
              className="absolute right-4 top-4 grid h-9 w-9 place-items-center rounded-full bg-white/10 hover:bg-white/20"
              aria-label="Zavrieť upozornenie"
            >
              <X size={19} strokeWidth={2.2} />
            </button>
              <p className="inline-flex rounded-full border border-orange-300/35 bg-orange-300/10 px-3 py-1 text-sm font-medium leading-snug text-orange-100">Dôležitá legislatívna zmena</p>
              <h2 id="aml-notice-title" className="relative mt-4 max-w-md text-3xl font-black leading-tight tracking-tight sm:text-4xl">Novela AML zákona mení povinnosti v praxi</h2>
              <p className="relative mt-2 text-sm font-bold text-orange-200">Od 1. júna 2026</p>
            </div>
            <div className="px-6 pb-6 pt-5 sm:px-8 sm:pb-8">
              <div className="space-y-2">
                <p className="text-sm leading-relaxed text-slate-700">
                  Od 1. júna 2026 je účinná novela AML zákona. <strong className="font-bold text-brand-navy">Povinné osoby sa musia zaregistrovať v portáli goAML</strong> a neobvyklé obchodné operácie sa už štandardne neoznamujú písomne, ale elektronicky cez goAML.
                </p>
                <p className="text-sm leading-relaxed text-slate-700">
                  Zmien je viac - radi vám bezplatne preveríme, čo sa týka vašej firmy, a navrhneme riešenie na mieru.
                </p>
              </div>
              <p className="mt-4 border-l-2 border-brand-orange pl-3 text-sm leading-relaxed text-slate-700">
                <strong className="mb-1 block text-base text-brand-navy">Týka sa novela aj vašej firmy?</strong>
                Zistíte, aké kroky sú potrebné a vyhnete sa rizikám.
              </p>
              <button
                type="button"
                onClick={() => {
                  amlNoticeRef.current?.close();
                  spotlightForm();
                }}
                className="mt-3 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-brand-orange px-5 py-3.5 text-xs font-black uppercase tracking-wide text-white shadow-[0_10px_22px_rgba(255,145,20,0.28)] transition-all hover:-translate-y-0.5 hover:bg-orange-600 hover:shadow-[0_14px_28px_rgba(255,145,20,0.34)]"
                style={{ fontFamily: NAV_FONT_FAMILY }}
              >
                Dohodnúť konzultáciu <ArrowUpRight size={16} />
              </button>
              <p className="mt-3 text-center text-xs text-slate-600">Konzultácia je bezplatná a nezáväzná.</p>
            </div>
          </dialog>

      {/* Hero Section */}
      <section className="relative min-h-[100svh] overflow-hidden bg-[#002b4e] pt-24 lg:pt-28">
        <div className="absolute inset-0 bg-right bg-no-repeat" style={{ backgroundImage: "url('/aml-hero-office-v1.webp')", backgroundSize: 'auto 94%' }}></div>
        <div className="absolute inset-0 bg-gradient-to-r from-[#002b4e] via-[#002b4e]/80 to-[#002b4e]/5"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-[#002b4e]/80 via-transparent to-[#002b4e]/25"></div>

        <div className="relative z-10 mx-auto flex min-h-[calc(100svh-7rem)] max-w-7xl items-center px-6 py-7 sm:px-10 lg:px-12 lg:py-8">
          <div className="grid w-full items-center gap-10 text-left lg:grid-cols-[minmax(300px,0.6fr)_minmax(600px,1fr)] lg:gap-9 xl:gap-12">
            <div className={`max-w-[520px] transition-all duration-1000 transform ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
              <div className="mb-5 flex items-start gap-5">
                <span className="mt-2.5 h-0.5 w-10 bg-brand-orange"></span>
                <div>
                  <span className="block text-xs font-bold uppercase tracking-[0.22em] text-white/85">Anti Money Laundering</span>
                  <span className="mt-1.5 block text-[11px] uppercase tracking-[0.18em] text-brand-orange">Zákon 297/2008 Z. z.</span>
                </div>
              </div>

              <h1 className="max-w-xl text-4xl font-black leading-[1.03] tracking-[-0.04em] text-white sm:text-5xl lg:text-[3.35rem]">
                Program vlastnej<br />činnosti
                <span className="mt-2 block italic text-brand-orange">dokumentácia AML</span>
              </h1>
              <p className="mt-5 max-w-[480px] text-base font-medium leading-relaxed text-slate-200">
                Pomôžeme vám s kompletnou AML agendou. Odhaľujte rizikové operácie a zamedzte legalizácii príjmov z trestnej činnosti odborne a v súlade s predpismi.
              </p>

              <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                <button onClick={scrollToForm} className="rounded-lg bg-brand-orange px-7 py-3.5 text-[11px] font-bold uppercase tracking-wider text-white shadow-xl shadow-orange-950/20 transition-all hover:-translate-y-0.5 hover:bg-orange-500 active:translate-y-0 sm:min-w-[205px]" style={{ fontFamily: NAV_FONT_FAMILY }}>Cenová ponuka AML</button>
                <button onClick={() => document.getElementById('aml-info')?.scrollIntoView({behavior:'smooth'})} className="rounded-lg border border-white/70 bg-transparent px-7 py-3.5 text-[11px] font-bold uppercase tracking-wider text-white transition-all hover:bg-white/10 sm:min-w-[215px]" style={{ fontFamily: NAV_FONT_FAMILY }}>Viac informácií</button>
              </div>

              <div className="mt-7 flex max-w-[470px] flex-wrap gap-x-8 gap-y-3 text-sm font-semibold text-white/85">
                <span className="border-l-2 border-brand-orange pl-3">Platba až po dodaní</span>
                <span className="border-l-2 border-brand-orange pl-3">Dodanie do 7 dní</span>
              </div>
            </div>

            <aside className="hidden lg:block">
              <div className="mb-4 flex items-center gap-4">
                <span className="h-0.5 w-10 bg-brand-orange"></span>
                <h2 className="text-xl font-black tracking-tight text-white">Prečo AML od nás?</h2>
              </div>

              <div className="grid grid-cols-3 gap-4">
                {[
                  { icon: FileSignature, title: 'Program na mieru', text: 'Dokumentáciu prispôsobíme vašej povinnej osobe a reálnej činnosti.' },
                  { icon: Search, title: 'Rizikové operácie', text: 'Nastavíme postupy na rozpoznanie a posúdenie neobvyklých obchodov.' },
                  { icon: ShieldCheck, title: 'Aktuálna legislatíva', text: 'Dokumenty spracujeme v súlade so zákonom č. 297/2008 Z. z.' },
                  { icon: ShieldAlert, title: 'Podpora pri kontrole', text: 'Pomôžeme vám pripraviť sa na kontrolu Finančnej spravodajskej jednotky.' },
                  { icon: FileText, title: 'Kompletné podklady', text: 'Získate program, poučenia, súhlasy aj potrebné formuláre.' },
                  { icon: HandCoins, title: 'Platba po dodaní', text: 'Za dokumentáciu platíte až po jej kompletnom odovzdaní.' }
                ].map(({ icon: Icon, title, text }) => (
                  <div key={title} className="min-h-[175px] rounded-xl border border-white/20 bg-[#002b4e]/40 p-4 shadow-[0_14px_38px_rgba(0,0,0,.08)] transition-transform duration-300 hover:-translate-y-1">
                    <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-white/10 text-brand-orange">
                      <Icon size={26} strokeWidth={1.8} />
                    </div>
                    <h3 className="text-[15px] font-black leading-snug text-white">{title}</h3>
                    <p className="mt-2 text-[14px] font-medium leading-relaxed text-white/85">{text}</p>
                  </div>
                ))}
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* Deliaca čiara */}
      <div className="max-w-7xl mx-auto px-10 relative overflow-hidden h-px">
         <div className="absolute inset-0 bg-gradient-to-r from-transparent via-slate-200 to-transparent animate-[grow-width_1.5s_ease-out_forwards]"></div>
      </div>
      <style>{`
        @keyframes grow-width {
          from { transform: scaleX(0); opacity: 0; }
          to { transform: scaleX(1); opacity: 1; }
        }
      `}</style>

      {/* 2. PROCES */}
      <section className="aml-process relative isolate overflow-hidden pt-16 pb-24 md:pb-28">
        <span className="service-dark-transition" aria-hidden="true" />
        <div className="max-w-7xl mx-auto px-6 sm:px-10 relative z-10 text-left">
          <section id="registracia-goaml" aria-labelledby="goaml-title" className="scroll-mt-24 text-slate-700">
            <p className="text-sm font-bold uppercase tracking-wider text-orange-700">Aktuálne legislatívne zmeny | AML 2026/2027</p>
            <h2 id="goaml-title" className="mt-3 text-3xl font-black tracking-tight text-brand-navy md:text-4xl">Povinná registrácia do goAML a novela AML zákona</h2>
            <p className="mt-5 max-w-4xl leading-relaxed">Novela AML zákona č. 297/2008 Z. z. priniesla od 1. júna 2026 nové povinnosti pre účtovníkov, realitné kancelárie a ďalšie povinné osoby. Jednou z najvýznamnejších zmien je povinná registrácia v informačnom systéme goAML.</p>
            <div className="mt-7 grid gap-4 lg:grid-cols-2">
              <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
                <div className="flex items-center gap-3">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-orange-50 text-orange-700"><CalendarDays size={22} aria-hidden="true" /></span>
                  <h3 className="text-xl font-bold text-brand-navy">Ešte nie ste registrovaní v goAML?</h3>
                </div>
                <div className="mt-5 rounded-xl bg-slate-100 p-4">
                  <p className="text-sm">Zákonná lehota pre existujúce povinné osoby</p>
                  <time dateTime="2026-11-30" className="mt-1 block text-lg font-bold line-through">30. november 2026</time>
                  <p className="mt-1 text-sm font-medium text-red-700">Lehota uplynula</p>
                </div>
                <div className="mt-3 rounded-xl bg-orange-50 p-4 text-orange-800">
                  <p className="text-sm">Nový predĺžený termín</p>
                  <time dateTime="2027-01-31" className="mt-1 block text-2xl font-bold">31. január 2027</time>
                </div>
                <p className="mt-4 leading-relaxed">Finančná spravodajská jednotka oznámila, že pri podaní žiadosti najneskôr do <strong>31. januára 2027</strong> nebude ukladať pokutu výlučne za oneskorenú registráciu.</p>
                <p className="mt-5 flex items-start gap-2 border-t border-slate-200 pt-4 leading-relaxed"><Info size={18} className="mt-1 shrink-0 text-brand-navy" aria-hidden="true" />Nové povinné osoby sa musia registrovať do 30 dní od vzniku tohto postavenia.</p>
                <a className="mt-4 inline-block font-semibold text-orange-800 underline" href="https://www.minv.sk/?financna-policia=" target="_blank" rel="noopener noreferrer">Oficiálny oznam finančnej polície</a>
              </div>
              <div className="flex flex-col items-start rounded-2xl bg-[#082c46] p-5 text-slate-100 sm:p-6">
                <span className="mb-4 grid h-11 w-11 place-items-center rounded-xl bg-white/10 text-brand-orange"><ShieldCheck size={24} aria-hidden="true" /></span>
                <h3 className="text-2xl font-bold text-white">Máte AML dokumentáciu v súlade s aktuálnou legislatívou?</h3>
                <p className="mt-4 leading-relaxed">Samotnou registráciou do goAML sa vaše AML povinnosti nekončia.</p>
                <p className="mt-3 leading-relaxed">Zabezpečíme vypracovanie alebo aktualizáciu AML dokumentácie na mieru vášmu podnikaniu, najmä:</p>
                <ul className="mt-4 space-y-3">
                  {[
                    'Program vlastnej činnosti povinnej osoby.',
                    'Identifikáciu a hodnotenie rizík.',
                    'Postupy identifikácie a kontroly klientov.',
                    'Pravidlá zisťovania a ohlasovania neobvyklých obchodných operácií.',
                  ].map(item => (
                    <li key={item} className="flex items-start gap-2"><CheckCircle2 size={18} className="mt-1 shrink-0 text-brand-orange" aria-hidden="true" />{item}</li>
                  ))}
                </ul>
                <p className="mb-5 mt-5 border-t border-white/20 pt-4 font-bold text-white">Nespoliehajte sa na neaktuálne vzory. Pripravte svoje podnikanie na plnenie AML povinností.</p>
                <button type="button" onClick={scrollToForm} className="mt-auto w-full rounded-xl bg-brand-orange px-5 py-3 text-sm font-bold text-white hover:bg-orange-600">Chcem vyriešiť svoje AML povinnosti →</button>
              </div>
            </div>
          </section>
          <div aria-hidden="true" className="relative mb-7 mt-12 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent lg:mb-9 lg:mt-16">
            <span className="absolute left-1/2 top-1/2 h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rotate-45 rounded-[1px] bg-brand-orange ring-4 ring-white" />
          </div>
          <div className="mb-6">
            <SlidingHeaderAML />
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { n: "1", t: "Úvodná konzultácia", d: "Zistíme vaše potreby a identifikujeme rozsah nutnej dokumentácie podľa typu podnikateľskej činnosti.", i: <Search /> },
              { n: "2", t: "Vypracovanie AML", d: "Do 5 pracovných dní spracujeme dokumentáciu AML v súlade s §20 a jej príslušné dokumenty.", i: <FileSignature /> },
              { n: "3", t: "Implementácia", d: "Pomôžeme s reálnym nasadením do praxe a postupmi pri neobvyklých operáciách a hláseniach FSJ", i: <Zap /> },
              { n: "4", t: "Platba po dodaní", d: "U nás platíte až po úplnom dodaní diela a vašej 100% spokojnosti s našou prácou. Ideme na to?", i: <HandCoins /> }
            ].map((step, i) => (
              <div key={i} className="bg-white/75 border border-[#e4ebf3] p-6 lg:p-8 rounded-[2rem] hover:bg-white hover:shadow-xl transition-all text-left relative group overflow-hidden">
                <div className="text-7xl font-black text-slate-100 absolute top-4 right-6 group-hover:text-brand-orange/5 transition-colors pointer-events-none">{step.n}</div>
                <div className="w-12 h-12 bg-brand-orange/10 rounded-xl flex items-center justify-center text-brand-orange mb-6 group-hover:bg-brand-orange group-hover:text-white transition-all">{step.i}</div>
                <h4 className="text-lg font-bold text-brand-navy mb-3">{step.t}</h4>
                <p className="text-slate-400 text-sm leading-relaxed">{step.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. KTO POTREBUJE AML? */}
      <div className="service-dark-background relative -mt-px overflow-hidden py-12 sm:py-14">
        {/* Particles v tmavej sekcii */}
        <div id="aml-dark-zone-particles" className="absolute inset-0 z-0"></div>

        <div className="max-w-7xl mx-auto px-10 relative z-10">
          <div className="grid lg:grid-cols-2 gap-9 lg:gap-16 items-start">
            <div className="space-y-5 text-left sm:space-y-6">
              <div className="space-y-4">
                <div className="service-section-label text-brand-orange font-black text-[10px] uppercase tracking-[0.4em]">Povinné osoby</div>
                <h2 className="text-3xl md:text-5xl font-black text-white tracking-tighter leading-tight">Účtovníci & realitky, <br/><span className="text-brand-orange italic">zbystrite pozornosť!</span></h2>
                <p className="text-lg text-white/50 font-medium leading-relaxed">
                  AML zákon sa týka širokého spektra subjektov – bez ohľadu na veľkosť podniku či počet klientov. Najviac kontrolovaných subjektov avšak nájdeme práve medzi realitnými kanceláriami a účtovnými spoloťnosťami. Podstatou AML je okrem iného najmä odhaľovanie neobvyklých obchodných operácií a prania špinavých peňazí.
                </p>
              </div>

              <aside className="rounded-2xl border border-white/10 bg-white/[.055] p-4 sm:p-5" aria-labelledby="aml-audience-note-title">
                <h3 id="aml-audience-note-title" className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-brand-orange">
                  <AlertCircle size={16} aria-hidden="true" />
                  Vedeli ste, že?
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-white/80">
                  Zákon definuje tzv. <strong className="font-semibold text-white">povinné osoby</strong>. Ide o subjekty vykonávajúce činnosť, pri ktorej je zvýšené riziko zneužitia na legalizáciu príjmov z trestnej činnosti. Okrem bánk či poisťovní sem patria najmä <strong className="font-semibold text-white">účtovníci, realitky, záložne či audítori</strong>.
                </p>
                <div className="mt-3 border-t border-white/10 pt-3">
                  <button type="button" onClick={scrollToForm} className="group inline-flex min-h-11 max-w-full items-center gap-2 rounded-lg bg-brand-orange px-4 py-2 text-left text-sm font-bold text-white transition-colors hover:bg-orange-600">
                    Chcem cenovú ponuku AML
                    <ArrowUpRight size={16} className="shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                  </button>
                </div>
              </aside>
            </div>

            <div className="grid w-full max-w-[500px] gap-2.5 lg:justify-self-end">
               {[
                 { t: "Banky a poisťovne", d: "...ale aj leasingové či investičné spoločnosti", i: <Building2 /> },
                 { t: "Účtovníci a audítori", d: "Daňoví, ekonomickí a organizační poradcovia", i: <HandCoins /> },
                 { t: "Realitné kancelárie", d: "Sprostredkovanie predaja and prenájmu nehnuteľností", i: <Home /> },
                 { t: "Advokáti and notári", d: "Najmä pri zakladaní firiem a správe majetku", i: <Scale /> },
                 { t: "Hazardné hry", d: "Prevádzkovatelia lotérií, herní a záložní", i: <Dice6 /> },
                 { t: "Vysoké hotovostné obchody", d: "Hotovostné obchody vo výške ≥ 15 000 €", i: <Banknote /> }
               ].map((item, idx) => (
                 <div key={idx} className="flex items-center gap-3 px-3.5 py-2.5 bg-white/5 border border-white/10 rounded-2xl hover:bg-white/10 transition-colors group sm:px-4">
                    <div className="w-9 h-9 shrink-0 [&>svg]:h-[18px] [&>svg]:w-[18px] bg-white/10 rounded-xl flex items-center justify-center text-brand-orange shadow-sm group-hover:bg-brand-orange group-hover:text-white transition-all">{item.i}</div>
                    <div className="text-left">
                       <h4 className="font-bold text-white text-base">{item.t}</h4>
                       <p className="text-white/65 text-xs mt-0.5">{item.d}</p>
                    </div>
                 </div>
               ))}
            </div>
          </div>
        </div>
      </div>

      {/* 4. ČO JE AML A PROGRAM VLASTNEJ ČINNOSTI */}
      <section id="aml-info" className="py-14 md:py-16 bg-slate-50 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-10 relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 lg:gap-20 items-start">
             <div className="space-y-8 text-left">
                <div className="space-y-4">
                  <div className="service-section-label text-brand-orange font-black text-[10px] uppercase tracking-[0.4em]">Legislatívne požiadavky</div>
                  <h2 className="text-2xl md:text-4xl font-black text-brand-navy tracking-tight leading-tight [text-wrap:balance]">Čo musí obsahovať program vlastnej činnosti <span className="text-brand-orange italic">a súvisiaca AML dokumentácia?</span></h2>
                </div>
                
                <div className="space-y-3">
                  {[
                    "identifikáciu, hodnotenie a riadenie AML rizík podľa činnosti firmy",
                    "konkrétne formy neobvyklých obchodných operácií typické pre dané podnikanie",
                    "postup identifikácie a preverovania klienta vrátane KÚV a členov riadiaceho orgánu",
                    "overovanie KÚV zo spoľahlivých zdrojov, nielen prevzatím údajov z registra",
                    "preverovanie politicky exponovaných a sankcionovaných osôb",
                    "priebežné monitorovanie klientov a aktualizáciu získaných údajov",
                    "postup posúdenia, zdržania a ohlásenia neobvyklej obchodnej operácie cez goAML",
                    "určenie osoby pre AML, jej právomocí, zastupovania a prístupu k informáciám",
                    "pravidlá uchovávania údajov a preukázateľného dokumentovania vykonaných úkonov",
                    "ochranu zamestnanca, pravidelné AML školenia a vnútornú kontrolu dodržiavania programu"
                  ].map((item, i) => (
                    <div key={i} className="flex items-start gap-3 text-sm font-bold text-slate-600 leading-relaxed">
                      <span className="text-brand-orange font-black text-lg leading-none mt-0.5">✓</span>
                      {item}
                    </div>
                  ))}
                </div>

             </div>

             <div className="space-y-8 text-left">
                <div className="space-y-4">
                  <div className="service-section-label text-brand-orange font-black text-[10px] uppercase tracking-[0.4em]">Legislatívny rámec</div>
                  <h2 className="text-2xl md:text-4xl font-black text-brand-navy tracking-tighter leading-tight">Program vlastnej <br/><span className="text-brand-orange italic">činnosti (§ 20)</span></h2>
                  <p className="text-lg text-slate-500 font-medium leading-relaxed">
  Každá povinná osoba musí mať <span className="font-bold text-brand-orange">písomne vypracovaný</span> Program vlastnej činnosti. Tento dokument definuje vaše interné procesy a preventívne opatrenia.
</p>
                </div>
                
                <div className="bg-brand-blue/5 border border-brand-blue/10 p-6 md:p-12 rounded-[3rem] space-y-8 shadow-sm">
                   <div className="flex items-center gap-3 text-brand-blue">
                      <ShieldCheck size={28} />
                      <h3 className="text-base md:text-xl font-black uppercase tracking-tight">podnikajte bezpečne</h3>
                   </div>
                   <p className="text-slate-600 text-sm leading-relaxed font-medium">
                     Správne nastavené AML vás chráni pred pokutami až do<span className="text-brand-blue font-bold"> výšky 10.000 €</span> a zvyšuje <span className="text-brand-blue font-bold">dôveryhodnosť vašej firmy</span>.
                   </p>
                   <button onClick={scrollToForm} className="w-full bg-brand-blue text-white py-3 sm:py-5 rounded-2xl font-bold uppercase text-xs tracking-wider hover:bg-brand-navy transition-all shadow-xl shadow-blue-500/10" style={{ fontFamily: NAV_FONT_FAMILY }}>
                     Cenová ponuka AML
                   </button>
                </div>
             </div>
          </div>
        </div>
      </section>

      <div className="w-full h-0.5 bg-gradient-to-r from-brand-orange to-transparent"></div>

      {/* 5. FORMULÁR */}
      <section id="aml-formular" className="service-contact">
         <span className="service-contact__waves" aria-hidden="true" />
         <div className="service-contact__wrap">
            <div className="service-contact__grid">
               <div className="service-contact__intro">
                  <div className="space-y-4">
                    <p className="service-contact__label">Ozvite sa nám</p>
                    <h2 className="text-3xl md:text-5xl font-black text-brand-navy tracking-tighter leading-tight">Nezáväzná cenová <br/>ponuka <span className="text-brand-orange italic">AML</span></h2>
                    <p className="service-contact__description">
                      Vyplňte nám formulár, prípadne sa ozvite e-mailom alebo telefonicky. Ozveme sa vám v čo najkratšom čase.
                    </p>
                  </div>
                  
                  <div className="service-contact__channels">
                    <a href="tel:+421948225713" className="service-contact__channel">
                      <span className="service-contact__icon"><Phone size={24} aria-hidden="true" /></span>
                      <span>
                        <span className="service-contact__channel-label">Telefónne číslo</span>
                        <strong>+421 948 225 713</strong>
                      </span>
                    </a>
                    <a href="mailto:sluzby@lordsbenison.eu" className="service-contact__channel">
                      <span className="service-contact__icon"><Mail size={24} aria-hidden="true" /></span>
                      <span>
                        <span className="service-contact__channel-label">E-mail</span>
                        <strong>sluzby@lordsbenison.eu</strong>
                      </span>
                    </a>
                  </div>
               </div>

               <div id="aml-consultation-card" className="scroll-mt-24 relative overflow-hidden rounded-3xl border border-slate-200/80 bg-white p-5 shadow-[0_30px_80px_-30px_rgba(0,43,78,0.28)] md:p-10">
                  <form className="space-y-4 font-sans" onSubmit={handleSubmit}>
                    <input
                      type="text"
                      name="website"
                      value={formData.website || ''}
                      onChange={handleChange}
                      className="hidden"
                      tabIndex={-1}
                      autoComplete="off"
                      aria-hidden="true"
                    />
                    <div className="space-y-1 text-left">
                      <label className="text-[11px] font-semibold text-slate-600 uppercase tracking-wider ml-1">Názov organizácie / Spoločnosti</label>
                      <input 
                        type="text" 
                        name="nazov"
                        value={formData.nazov || ''}
                        onChange={handleChange}
                        maxLength={120}
                        placeholder="Firma s.r.o." 
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm font-normal text-slate-700 placeholder-slate-400 focus:ring-2 focus:ring-brand-blue/10 focus:border-brand-blue outline-none transition-all" 
                        required 
                      />
                    </div>

                    <div className="grid md:grid-cols-2 gap-4">
                      <div className="space-y-1 text-left">
                        <label className="text-[11px] font-semibold text-slate-600 uppercase tracking-wider ml-1">IČO</label>
                        <input 
                          type="text" 
                          name="ico"
                          value={formData.ico || ''}
                          onChange={handleChange}
                          maxLength={20}
                          placeholder="12345678" 
                          className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm font-normal text-slate-700 placeholder-slate-400 focus:ring-2 focus:ring-brand-blue/10 focus:border-brand-blue outline-none transition-all" 
                          required 
                        />
                      </div>
                      <div className="space-y-1 text-left">
                        <label className="text-[11px] font-semibold text-slate-600 uppercase tracking-wider ml-1">Váš e-mail</label>
                        <input 
                          type="email" 
                          name="email"
                          value={formData.email || ''}
                          onChange={handleChange}
                          maxLength={160}
                          placeholder="vas@email.sk" 
                          className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm font-normal text-slate-700 placeholder-slate-400 focus:ring-2 focus:ring-brand-blue/10 focus:border-brand-blue outline-none transition-all" 
                          required 
                        />
                      </div>
                    </div>

                    <div className="space-y-1 text-left">
                      <label className="text-[11px] font-semibold text-slate-600 uppercase tracking-wider ml-1">Podnikateľská činnosť</label>
                      <input 
                        type="text" 
                        name="podnikatelska_cinnost"
                        value={formData.podnikatelska_cinnost || ''}
                        onChange={handleChange}
                        maxLength={120}
                        placeholder="Napr. Účtovná kancelária" 
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm font-normal text-slate-700 placeholder-slate-400 focus:ring-2 focus:ring-brand-blue/10 focus:border-brand-blue outline-none transition-all" 
                        required 
                      />
                    </div>

                    <div className="space-y-1 text-left">
                      <label className="text-[11px] font-semibold text-slate-600 uppercase tracking-wider ml-1">Telefónne číslo</label>
                      <input 
                        type="tel" 
                        name="telefon"
                        value={formData.telefon || ''}
                        onChange={handleChange}
                        maxLength={40}
                        placeholder="+421 XXX XXX XXX" 
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm font-normal text-slate-700 placeholder-slate-400 focus:ring-2 focus:ring-brand-blue/10 focus:border-brand-blue outline-none transition-all" 
                        required 
                      />
                    </div>

                    <div className="space-y-1 text-left">
                      <label className="text-[11px] font-semibold text-slate-600 uppercase tracking-wider ml-1">Vaša správa (voliteľné)</label>
                      <textarea 
                        rows={2} 
                        name="message"
                        value={formData.message || ''}
                        onChange={handleChange}
                        maxLength={2500}
                        placeholder="Popíšte Vašu požiadavku..." 
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm font-normal text-slate-700 placeholder-slate-400 focus:ring-2 focus:ring-brand-blue/10 focus:border-brand-blue outline-none resize-none transition-all"
                      ></textarea>
                    </div>

                    <div className="flex items-start gap-3 mb-4">
                      <input 
                        type="checkbox" 
                        id="gdpr-consent"
                        className="mt-1 w-4 h-4 text-brand-orange border-gray-300 rounded focus:ring-brand-orange focus:ring-2"
                        required
                      />
                      <label htmlFor="gdpr-consent" className="text-xs text-slate-600 leading-relaxed">
                        Potvrdzujem, že som sa oboznámil/a so{" "}
                        <a 
                          href="/zasady-ochrany-osobnych-udajov-gdpr.html" 
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="text-orange-500 hover:text-orange-600 underline transition-colors font-medium"
                        >
                          Zásadami spracúvania osobných údajov
                        </a>
                      </label>
                    </div>

                    <button 
                      type="submit" 
                      disabled={isSubmitting}
                      className="w-full px-6 py-3 sm:px-10 sm:py-5 bg-brand-orange text-white rounded-2xl font-bold uppercase text-xs tracking-wider shadow-xl shadow-orange-500/20 hover:scale-[1.02] active:scale-95 transition-all flex items-center justify-center gap-3 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {isSubmitting ? (
                        <><RefreshCw className="animate-spin" size={18} /> Odosielam...</>
                      ) : (
                        <>Odoslať žiadosť <Send size={18} /></>
                      )}
                    </button>
                    
                    {/* Success/Error Messages */}
                    {submitStatus === 'success' && (
                      <div className="mt-6 p-4 bg-emerald-50 border border-emerald-200 rounded-xl text-center">
                        <div className="flex items-center justify-center gap-3 mb-2">
                          <CheckCircle2 className="text-emerald-500" size={24} />
                          <h4 className="text-lg font-semibold text-emerald-800">Žiadosť odoslaná!</h4>
                        </div>
                        <p className="text-sm text-emerald-600">Ďakujeme za váš záujem. Ozveme sa vám čo najskôr.</p>
                      </div>
                    )}
                    
                    {submitStatus === 'error' && (
                      <div className="mt-6 p-4 bg-rose-50 border border-rose-200 rounded-xl text-center">
                        <div className="flex items-center justify-center gap-3 mb-2">
                          <AlertCircle className="text-rose-500" size={24} />
                          <h4 className="text-lg font-semibold text-rose-800">Chyba pri odosielaní</h4>
                        </div>
                        <p className="text-sm text-rose-600">Nepodarilo sa odoslať žiadosť. Skúste to prosím znova.</p>
                      </div>
                    )}
                  </form>
               </div>
            </div>
         </div>
      </section>
      <MarketingFooter onNavigate={onNavigate} onRegister={onRegister} />
      <CookieConsent />
    </div>
  );
};
