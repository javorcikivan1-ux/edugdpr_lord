import { LatestArticles } from './LatestArticles';
import { ServiceMenuLabel } from '../common/ServiceMenuLabel';
import React, { useState, useEffect, useRef } from 'react';
import { 
  Pause,
  Play,
  Bell,
  Handshake,
  Headset,
  RefreshCw,
  Target,
  ShieldCheck, 
  ChevronRight, 
  CheckCircle2, 
  Phone, 
  Mail, 
  Zap, 
  Users, 
  Coffee, 
  Star,
  Quote,
  Menu,
  X,
  ArrowRight,
  Shield,
  FileText,
  Briefcase,
  Search,
  GraduationCap,
  ShoppingCart,
  DollarSign,
  Lightbulb,
  Globe,
  Instagram,
  Linkedin,
  Facebook,
  AlertCircle,
  Clock,
  ExternalLink,
  LogIn,
  ChevronDown,
  UserPlus,
  ChevronLeft,
  Layout,
  Trophy,
  FileCheck2,
  MapPin,
  Building2,
} from 'lucide-react';
import { productServiceLinks, NAV_CSS_CLASSES, AUTH_BUTTON_TEXT, NAV_FONT_FAMILY } from '../common/navigation';
import CookieConsent from './CookieConsent';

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

const isMobileViewport = () => typeof window !== 'undefined' && window.innerWidth < 768;

export const LandingPage: React.FC<{ 
  onAuth: () => void, 
  onRegister: () => void,
  onNavigate: (view: string, path: string) => void
}> = ({ onAuth, onRegister, onNavigate }) => {
  const [expandedTestimonials, setExpandedTestimonials] = useState<{[key: number]: boolean}>({});
  const [activeSlide, setActiveSlide] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [currentTestimonialIndex, setCurrentTestimonialIndex] = useState(0);
  const [slideProgress, setSlideProgress] = useState(0);
  const [slidesPaused, setSlidesPaused] = useState(false);
  const slideElapsed = useRef(0);
  const complyoScreenRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const screen = complyoScreenRef.current;
    if (!screen) return;

    // Homography from a 540 × 365 plane to the measured screen corners in
    // the 1920 × 819 artwork: TL (746, 253), TR (1281.3, 231.7),
    // BR (1244.2, 612), BL (698.2, 595). CSS positioning supplies TL.
    const fitScreen = (width: number) => {
      if (width <= 0) return;
      const scale = width / 540;
      screen.style.transform = `matrix3d(
        0.8926309623615486, -0.035518474683917424, 0, ${-0.00018431782913272486 / scale},
        -0.1275068121933523, 0.9122872336846555, 0, ${-0.00007221949615557751 / scale},
        0, 0, 1, 0,
        0, 0, 0, 1
      )`;
    };

    fitScreen(parseFloat(getComputedStyle(screen).width));
    const observer = new ResizeObserver(([entry]) => fitScreen(entry.contentRect.width));
    observer.observe(screen);
    return () => observer.disconnect();
  }, []);
  
  const toggleTestimonial = (index: number) => {
    setExpandedTestimonials(prev => ({
      ...prev,
      [index]: !prev[index]
    }));
  };

  const nextTestimonial = () => {
    const isMobile = window.innerWidth < 768;
    const maxIndex = Math.max(0, testimonials.length - (isMobile ? 1 : 3));
    setCurrentTestimonialIndex((prev) => (prev + 1 > maxIndex) ? 0 : prev + 1);
  };

  const prevTestimonial = () => {
    const isMobile = window.innerWidth < 768;
    const maxIndex = Math.max(0, testimonials.length - (isMobile ? 1 : 3));
    setCurrentTestimonialIndex((prev) => (prev - 1 < 0) ? maxIndex : prev - 1);
  };

  const goToTestimonial = (index: number) => {
    setCurrentTestimonialIndex(index);
  };

  const goToSlide = (index: number) => {
    slideElapsed.current = 0;
    setActiveSlide(index);
    setSlideProgress(0); // Reset progress when manually changing slide
  };

  // Touch/swipe handlers for mobile
  const [touchStart, setTouchStart] = useState(0);
  const [touchEnd, setTouchEnd] = useState(0);

  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchStart(e.targetTouches[0].clientX);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    setTouchEnd(e.targetTouches[0].clientX);
  };

  const handleTouchEnd = () => {
    if (!touchStart || !touchEnd) return;
    
    const distance = touchStart - touchEnd;
    const isLeftSwipe = distance > 50;
    const isRightSwipe = distance < -50;

    if (isLeftSwipe) {
      nextTestimonial();
    }
    if (isRightSwipe) {
      prevTestimonial();
    }
  };
  
  const heroSlides = [
    {
      title: "Neprehliadnite nový zákon o ochrane osobných údajov",
      highlight: "GDPR",
      mobileTitle: "Nový zákon o ochrane osobných údajov",
      mobileDescription: "Od 1. januára 2027 má nahradiť zákon č. 18/2018 Z. z. Preverte si GDPR dokumentáciu včas.",
      subtitle: "Preverte si GDPR dokumentáciu včas",
      description: "Od 1. januára 2027 má nadobudnúť účinnosť nový zákon o ochrane osobných údajov, ktorý v plnom rozsahu nahradí doterajší zákon č.\u00a018/2018\u00a0Z.\u00a0z.\nPripravte svoje podnikanie na nové zákonné požiadavky včas.",
      target: { view: 'gdpr', path: '/gdpr' }
    },
    {
      title: "Školenia zamestnancov — v oblasti GDPR",
      highlight: "GDPR",
      mobileTitle: "GDPR školenia pre zamestnancov",
      mobileDescription: "S platformou Complyo splníte povinné oboznamovanie online a preukázateľne.",
      subtitle: "Školenia sú dôležitou súčasťou GDPR",
      description: "Vďaka našej školiacej platforme budete mať kompletný prehľad o stave vzdelávania Vašich zamestnancov.",
      target: { view: 'trainings_info', path: '/skolenia' }
    },
    {
      title: "Chráňte svoj e-shop s novými VOP na mieru",
      highlight: "VOP na mieru",
      mobileTitle: "VOP na mieru pre váš\ne‑shop",
      mobileDescription: "Pripravíme obchodné podmienky podľa aktuálnej legislatívy a potrieb vášho e-shopu.",
      subtitle: "Máte e-shop, alebo uzatvárate zmluvy na diaľku?",
      description: "Nespoliehajte sa na univerzálne vzory obchodných podmienok. Pripravíme vám obchodné podmienky na mieru v súlade s aktuálnou legislatívou, ktoré zohľadnia potreby vášho podnikania a pomôžu minimalizovať právne riziká.",
      target: { view: 'vop', path: '/vop' }
    }
  ];

  const testimonials = [
    {
      name: "Ivana Mišutková",
      role: "FIDELIS SLOVAKIA s.r.o.",
      text: "Ďakujeme za ústretovú a profesionálnu spoluprácu. Keď sme si vybrali spoločnosť LORD'S BENISON s.r.o. urobili sme vynikajúce rozhodnutie. Skvelý prístup, ochota, spracovanie dokumentácie, ako mailom, tak aj telefonicky. Pani Urbowicz je milá, ústretová, všetko nám bez problémov vysvetlila aj poradila. Spoluprácu s LORD'S BENISON s.r.o. určite odporúčam.",
      logoUrl: "https://i.ibb.co/nqXkKg52/hromex.png",
      avatar: "IM"
    },

   
  {
      name: "Ing. Jozef Mašura",
      role: "AutoHouse.sk s.r.o.",
      text: "Ocenujem profesionalny pristup. Vzdy vysvetlene kroky, zodpovedane otazky, vyborna komunikacia mailom alebo po telefone, dodrzane terminy. Vypracovane GDPR, vzdy zapracovane zmeny v zakonoch, pripomenutie k upravam na e-shope. Taktiez aktualizacia VOP podmienok so vsetkymi potrebnymi nalezitostami. Odporucam. Vedia co robia.",
      logoUrl: "https://lordsbenison.sk/wp-content/uploads/2026/02/Bez-nazvu-0.png",
      avatar: "JM"
    },

  {
    name: "Ing. Milan Svitana",
    role: "Z&H Lean, s. r. o.",
    text: "Spoluprácu považujem za veľkú podporu. Komunikácia zo strany firmy je profesionálna, kompetentná a ľudská. Prístup hodnotím ako veľmi prozákaznícky. Ak potrebujete poriešiť zákonné povinnosti, pri tejto firme chybu neurobíte.",
    logoUrl: "https://lordsbenison.sk/wp-content/uploads/2026/02/zahean_imgupscaler.ai_Upscaler_2K.png",
    avatar: "MS"
  },
  {
    name: "Ing. Peter Ferčer",
    role: "Dynamic Office s.r.o.",
    text: "S firmou som bol maximálne spokojný. Potreboval som vypracovať obchodné podmienky a GDPR pre svoj e-shop www.rainpro.sk a všetko prebehlo rýchlo, presne a bez zbytočných komplikácií. Oceňujem ich odborné znalosti, jasnú komunikáciu a ochotu vysvetliť mi všetky detaily. Dokumenty boli pripravené na mieru môjmu podnikaniu a v súlade s platnou legislatívou. Profesionálny prístup, férové ceny a ľudská komunikácia – určite odporúčam každému, kto hľadá spoľahlivého partnera pre právne náležitosti svojho podnikania.",
    logoUrl: "https://i.ibb.co/chhNWdzS/Bez-nazvu-0-1.png",
    avatar: "PF"
  },
  
  {
    name: "Bc. Timothée Volpi",
    role: "JustCreate3D s. r. o.",
    text: "Firma LORD´S BENISON ma telefonicky oslovila ohľadom vypracovania dokumentácie GDPR. Nechal som si v tejto veci poradiť a dobre som urobil 😊. Cena mi prišla férová. S komunikáciou a odbornosťou som nadmieru spokojný. Dodávateľ dokumentácie proaktívne sleduje nové zákony a zabezpečuje aby bol môj e-shop kontinuálne legislatívne zabezpečený, čo vnímam ako najväčšie pozitívum tejto spolupráce. Prácu s touto spoločnosťou vrelo odporúčam.",
    logoUrl: "https://lordsbenison.sk/wp-content/uploads/2026/02/just.png",
    avatar: "TV"
  },
  {
    name: "Ing. Katka Ličková",
    role: "Katkaparfumery s. r. o.",
    text: "So spoločnosťou LORD´S BENISON, konkrétne s pánom Javorčíkom som bola nadmieru spokojná. Pripravil mi Obchodné podmienky pre e-shop na mieru a bol maximálne ústretový, promptný a mohla som sa spoľahnúť na vysokú odbornosť a jeho rady. Každému odporúčam, či už riešite akúkoľvek legislatívu pre Vaše podnikanie, alebo len potrebujete odborné poradenstvo v danej oblasti. Určite ostávam verný klient a rada sa na Vás obrátim aj v budúcnosti.",
    logoUrl: "https://lordsbenison.sk/wp-content/uploads/2026/02/katka.png",
    avatar: "KL"
  },


 {
    name: "Ing. Vladimír Michal",
    role: "ARTFORUM spol. s r.o.",
    text: "Za našu spoločnosť hodnotím spoluprácu pri vypracovaní VOP pre náš eshop vysoko pozitívne. LORD'S Benison prostredníctvom pána Javorčíka vyniká rýchlosťou, komunikáciou aj ľudským prístupom.",
    logoUrl: "https://lordsbenison.sk/wp-content/uploads/2026/02/artforum.png",
    avatar: "VM"
  },

  {
    name: "www.vrecko.sk",
    role: "Black Shark s.r.o.",
    text: "Radi by sme vyjadrili svoju maximálnu spokojnosť s prácou pána Javorčíka z firmy LORD´S BENISON s.r.o. za jeho profesionálny prístup pri vypracovaní obchodných podmienok pre náš e-shop www.vrecko.sk. Pán Javorčík preukázal výnimočné odborné znalosti a starostlivosť o detaily. Komunikácia bola vždy promptná a príjemná a riešenia presne reflektovali charakter nášho podnikania. Služby môžeme s radosťou odporučiť všetkým, ktorí hľadajú spoľahlivého odborníka.",
    logoUrl: "https://lordsbenison.sk/wp-content/uploads/2026/02/Bez-nazvu-0_imgupscaler.ai_Upscaler_2K-1.png",
    avatar: "VS"
  },
  {
    name: "Ing. Marián Hromádka",
    role: "HROMEX s. r. o.",
    text: "Spoločnosť, ktorá aj reálne plní to, k čomu sa zmluvne zaviaže. Veľmi ochotný prístup zamestnancov, odborne nám všetko vysvetlili a podklady doručili v stanovenom termíne. Odporúčam aj iným firmám.",
    logoUrl: "https://lordsbenison.sk/wp-content/uploads/2026/02/hromex-2.png",
    avatar: "MH"
  },
  {
    name: "Ing. Jozef Opálený",
    role: "Debongré, s.r.o.",
    text: "Spolupráca bola na vysoko profesionálnej úrovni, vecná, presná a veľmi ústretová. Pani Urbowicz môžem všetkým potenciálnym klientom len odporučiť, všetko prebehlo perfektne.",
    logoUrl: "https://lordsbenison.sk/wp-content/uploads/2026/02/debomgre.png",
    avatar: "JO"
  },
  {
    name: "Milan Orto",
    role: "BOATS Slovakia",
    text: "Ďakujeme za profesionálny prístup a odborné rady, perfektná komunikácia telefonicky aj e-mailom. Ochotne všetko vysvetlili a expresne podklady dodali, odporúčam aj iným firmám.",
    logoUrl: "https://lordsbenison.sk/wp-content/uploads/2026/02/eclny.sk_.png",
    avatar: "MO"
  },
  {
    name: "Ing. M. Sütöová",
    role: "MARSUT",
    text: "V mene svojom aj ostatných 9 spoločností sa Vám chcem poďakovať za spoluprácu pri vypracovaní internej smernice GDPR. Oceňujem zodpovedný, ústretový prístup a ochotu pri nekonečnom vysvetľovaní. Som rada, že sme sa rozhodli pre Vás. Ďakujeme a tešíme sa na ďalšiu spoluprácu.",
    logoUrl: "https://lordsbenison.sk/wp-content/uploads/2026/02/sutova.png",
    avatar: "MS"
  },
  {
    name: "www.jumikos.sk",
    role: "JUMIKOS, s.r.o.",
    text: "Z hľadiska odbornosti, ústretovosti a komunikácie úplná spokojnosť. Ak hľadáte firmu na dlhodobú spoluprácu v GDPR, tak LORD´S BENISON môžem všetkým len odporučiť.",
    logoUrl: "https://lordsbenison.sk/wp-content/uploads/2026/02/jumikos.png",
    avatar: "JU"
  }

  
  ];

  const slideCount = heroSlides.length;
  useEffect(() => {
    if (slidesPaused) return;
    const timer = window.setInterval(() => {
      slideElapsed.current += 100;
      if (slideElapsed.current >= 8000) {
        slideElapsed.current = 0;
        setActiveSlide(previous => (previous + 1) % slideCount);
      }
      setSlideProgress(slideElapsed.current / 80);
    }, 100);
    return () => window.clearInterval(timer);
  }, [slidesPaused, slideCount]);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', handleScroll);

    if ((window as any).tsParticles) {
      // HEADER PARTICLES KONFIGURÁCIA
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

      // HLAVNÁ KONFIGURÁCIA BEZ ČIAR (LINKS: ENABLE: FALSE)
      const heroParticlesConfig = {
        fpsLimit: 60,
        interactivity: {
          events: { onHover: { enable: true, mode: "repulse" },  resize: true },
          modes: { 
            repulse: { distance: 100, duration: 0.4 },
            push: { quantity: 4 } 
          }
        },
        particles: {
          color: { value: ["#ffffff", "#F7941D"] },
          links: { enable: false }, // TU SME ODSTRÁNILI ČIARY
          move: { enable: true, speed: 0.7, direction: "none", outModes: { default: "bounce" } },
          number: { density: { enable: true, area: 800 }, value: 120 }, // Mierne viac bodiek pre dynamiku
          opacity: { value: 0.3 },
          shape: { type: "circle" },
          size: { value: { min: 1, max: 2.5 } }
        },
        detectRetina: true
      };

      const darkParticlesConfig = {
        fpsLimit: 60,
        interactivity: {
          events: { onHover: { enable: true, mode: "repulse" },  resize: true },
          modes: { 
            repulse: { distance: 100, duration: 0.4 },
            push: { quantity: 4 } 
          }
        },
        particles: {
          color: { value: ["#ffffff", "#F7941D"] },
          links: { color: "#ffffff", distance: 150, enable: true, opacity: 0.1, width: 1 },
          move: { enable: true, speed: 0.7, direction: "none", outModes: { default: "bounce" } },
          number: { density: { enable: true, area: 800 }, value: 30 },
          opacity: { value: 0.3 },
          shape: { type: "circle" },
          size: { value: { min: 1, max: 2.5 } }
        },
        detectRetina: true
      };

      const lightParticlesConfig = {
        fpsLimit: 60,
        particles: {
          color: { value: "#F7941D" },
          move: { enable: true, speed: 0.4, direction: "top", outModes: { default: "out" } },
          number: { density: { enable: true, area: 800 }, value: 12 },
          opacity: { value: 0.06 },
          shape: { type: "circle" },
          size: { value: { min: 2, max: 4 } }
        },
        detectRetina: true
      };

      // Načítaj particles len ak kontajnery existujú v DOM
      if (document.getElementById("landing-nav-particles")) {
        (window as any).tsParticles.load("landing-nav-particles", headerConfig);
      }
      if (document.getElementById("hero-particles")) {
        (window as any).tsParticles.load("hero-particles", heroParticlesConfig);
      }
      if (document.getElementById("dark-particles-why")) {
        (window as any).tsParticles.load("dark-particles-why", darkParticlesConfig);
      }
      if (document.getElementById("dark-particles-vop")) {
        (window as any).tsParticles.load("dark-particles-vop", darkParticlesConfig);
      }
      if (document.getElementById("light-particles-platform")) {
        (window as any).tsParticles.load("light-particles-platform", lightParticlesConfig);
      }
      if (document.getElementById("light-particles-gdpr")) {
        (window as any).tsParticles.load("light-particles-gdpr", lightParticlesConfig);
      }
    }

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, [heroSlides.length]);

  const navLinks: NavItem[] = [
    { name: 'Školenia', href: '/skolenia', action: () => onNavigate('trainings_info', '/skolenia'), type: 'link' },
    { 
      name: 'Služby', 
      href: '#', 
      type: 'dropdown',
      items: [
        { name: 'GDPR dokumentácia', href: '/gdpr', action: () => onNavigate('gdpr', '/gdpr') },
        { name: 'Obchodné podmienky', href: '/vop', action: () => onNavigate('vop', '/vop') },
        { name: 'AML dokumentácia', href: '/aml', action: () => onNavigate('aml', '/aml') },
        ...productServiceLinks(onNavigate),
      ]
    },
    { name: 'Registrácia', href: '#', type: 'link', action: onRegister },
    { name: 'Cenník', href: '/skolenia#pricing', action: () => onNavigate('trainings_info', '/skolenia#pricing'), type: 'link' },
    { name: 'Blog', href: '/blog', action: () => onNavigate('blog', '/blog'), type: 'link' },
    { name: 'Kontakt', href: '/kontakt', type: 'link', action: () => onNavigate('contact', '/kontakt') },
  ];

  const DidYouKnowCard = ({ children, onClick, showMoreInfo = true }: { children: React.ReactNode, onClick?: () => void, showMoreInfo?: boolean }) => (
    <div 
      className="relative bg-brand-orange/5 border border-brand-orange/20 rounded-[2.5rem] p-6 md:p-10 overflow-hidden shadow-sm hover:shadow-lg transition-shadow duration-300 cursor-pointer"
      onClick={onClick}
    >
      <div className="absolute -top-10 -right-10 w-40 h-40 bg-brand-orange/10 rounded-full blur-3xl"></div>
      <div className="relative z-10 space-y-4">
        <div className="flex items-center gap-3">
          <img src="/question-icon.png" alt="" aria-hidden="true" className="w-10 h-10 object-contain drop-shadow-md" />
          <span className="text-brand-orange font-black text-sm uppercase">Vedeli ste, že?</span>
        </div>
        <p className="text-slate-500 text-sm leading-relaxed font-medium">
          {children}
        </p>
        {showMoreInfo && (
          <div className="flex items-center gap-2 text-brand-orange text-sm font-medium">
            <span className="underline decoration-brand-orange/30 underline-offset-4">Kliknite pre viac informácií</span>
            <ChevronRight size={16} />
          </div>
        )}
      </div>
    </div>
  );

  const scrollToForm = () => {
    setTimeout(() => {
      const formElement = document.getElementById('kontaktny-formular');
      if (formElement) {
        formElement.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }, 100);
  };

  return (
    <div className="marketing-page min-h-screen font-sans overflow-x-hidden scroll-smooth bg-white text-left">

      {/* Navigation */}
      <div className={`fixed inset-x-0 z-[2000] flex justify-center transition-all duration-700 ${scrolled ? 'lg:top-4 lg:px-6 top-0 px-0' : 'top-0 px-0'}`}>
        <nav 
          className={`w-full transition-all duration-700 relative overflow-visible ${
            scrolled 
              ? 'lg:bg-white/95 lg:backdrop-blur-md lg:max-w-[95%] lg:h-16 lg:rounded-full lg:shadow-[0_20px_50px_rgba(0,0,0,0.12)] lg:border lg:border-slate-100 bg-[#002b4e] h-16 border-b border-white/5' 
              : 'w-full lg:h-24 h-16 border-b border-white/10 bg-[#002b4e]/35 backdrop-blur-md shadow-[0_10px_35px_rgba(0,20,38,0.10)]'
          }`}
        >
          {/* Particles Container */}
          <div 
            id="landing-nav-particles" 
            className={`absolute inset-0 z-0 pointer-events-none transition-all duration-700 ${scrolled ? 'opacity-0 invisible' : 'opacity-100 visible'}`}
          ></div>

          {/* Centered Content Container */}
          <div className={`mx-auto h-full flex items-center justify-between px-10 relative z-10 transition-all duration-700 ${scrolled ? 'max-w-full' : 'max-w-7xl'}`}>
            {/* Logo Section */}
            <div className="flex items-center group cursor-pointer" onClick={() => window.scrollTo({top: 0, behavior: 'smooth'})}>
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

            {/* Desktop Navigation Links */}
            <div className="hidden lg:flex items-center gap-8">
              {navLinks.map(link => (
                <div key={link.name} className="relative group/parent">
                  {link.type === 'dropdown' ? (
                    <button 
                      className={`flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider transition-colors py-2 cursor-pointer ${scrolled ? 'text-brand-navy hover:text-brand-orange' : 'text-white/90 hover:text-brand-orange'}`}
                      style={{ fontFamily: NAV_FONT_FAMILY }}
                    >
                      {link.name} <ChevronDown size={14} className="group-hover/parent:rotate-180 transition-transform" />
                    </button>
                  ) : (
                    <a 
                      href={link.href} 
                      onClick={(e) => { if(link.action) { e.preventDefault(); link.action(); } }}
                      className={`inline-flex items-center relative text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer group/nav py-2 ${link.active ? 'text-brand-orange' : (scrolled ? 'text-brand-navy hover:text-brand-orange' : 'text-white/90 hover:text-white')}`}
                      style={{ fontFamily: NAV_FONT_FAMILY }}
                    >
                      {link.name === 'Školenia' ? (
                        <>
                          <span style={{ textTransform: 'none' }}>PLATFORMA</span>&nbsp;<span className="text-brand-orange italic text-base" style={{ textTransform: 'none' }}>Complyo</span>
                        </>
                      ) : (
                        link.name
                      )}
                      <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-brand-orange transition-all duration-300 group-hover/nav:w-full"></span>
                    </a>
                  )}

                  {link.type === 'dropdown' && (
                    <div className="absolute top-full left-0 pt-4 opacity-0 translate-y-2 pointer-events-none group-hover/parent:opacity-100 group-hover/parent:translate-y-0 group-hover/parent:pointer-events-auto transition-all duration-300">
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
              <button 
                onClick={onAuth} 
                className={NAV_CSS_CLASSES.DESKTOP_AUTH_BUTTON}
                style={{ fontFamily: NAV_FONT_FAMILY }}
              >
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
                      className="block w-full text-left bg-white/5 backdrop-blur-md rounded-2xl px-5 py-3 text-base font-semibold text-white/90 hover:text-white hover:bg-white/10 border border-white/10 transition-all cursor-pointer"
                      style={{ fontFamily: NAV_FONT_FAMILY }}
                    >
                      {link.name === 'Školenia' ? (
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

      {/* Hero Section */}
      {/* Reversible hero experiment: remove the next background layer and restore particle opacity to return to the original. */}
      <section className="landing-hero landing-hero-legal-experiment relative w-full overflow-hidden bg-[#002b4e] lg:flex lg:h-[100svh] lg:min-h-[640px] lg:items-center">
        <div
          className="hero-legal-experiment-bg absolute inset-0 z-0 bg-cover bg-center bg-no-repeat pointer-events-none"
          style={{ backgroundImage: "url('/hero-legal-experiment-v5.png')" }}
        ></div>
        <div className="absolute inset-0 z-[1] bg-[linear-gradient(90deg,rgba(0,43,78,.58)_0%,rgba(0,43,78,.36)_45%,rgba(0,31,57,.18)_72%,rgba(0,31,57,.08)_100%)] pointer-events-none"></div>
        <div id="hero-particles" className="absolute inset-0 z-[2] w-full h-full opacity-35"></div>
        <div className="absolute inset-0 z-[3] bg-gradient-to-b from-[#003d6d]/15 via-transparent to-[#002b4e]/45 pointer-events-none"></div>
        <div className="pointer-events-none absolute inset-0 z-[4] bg-gradient-to-b from-[#002b4e]/90 via-[#002b4e]/70 to-[#002b4e]/95 lg:hidden" />
        
        <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-col px-5 pb-12 pt-24 sm:px-6 lg:h-full lg:flex-row lg:items-center lg:py-0">
          <div className="order-2 relative w-full max-w-4xl text-left lg:top-[5px] lg:h-[400px]">
            <div className="min-h-[10rem] lg:hidden">
              <h1 className="max-w-md whitespace-pre-line text-[clamp(1.7rem,7.6vw,2.4rem)] font-black leading-[1.08] tracking-tight text-white">
                {heroSlides[activeSlide].mobileTitle}
              </h1>
              <p className="mt-3 max-w-md text-sm leading-relaxed text-white/85">
                {heroSlides[activeSlide].mobileDescription}
              </p>
            </div>
            {heroSlides.map((slide, idx) => {
              const Heading = activeSlide === idx ? 'h1' : 'h2';

              return (
              <div key={idx} aria-hidden={activeSlide !== idx} className={`absolute inset-0 hidden flex-col justify-start pt-4 transition-all duration-1000 transform lg:flex ${activeSlide === idx ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-12 scale-95 pointer-events-none'}`}>
                {slide.target.view === 'trainings_info' && (
                  <>
                    <Heading className="landing-hero-title text-[28px] sm:text-4xl md:text-7xl font-black text-white leading-[1.05] tracking-tighter mb-6 drop-shadow-2xl">
                       <span className="sm:hidden">
                         <span className="block text-brand-orange">Školenia zamestnancov</span>
                         <span className="block">v oblasti <span className="text-brand-orange">GDPR</span></span>
                       </span>
                       <span className="hidden sm:block">
                         <span className="block text-brand-orange">Školenia zamestnancov</span>
                         <span className="block">v oblasti <span className="text-brand-orange">GDPR</span></span>
                       </span>
                    </Heading>
                    <p className="mb-10 max-w-xl border-l-[3px] border-brand-orange/50 pl-3 text-left text-sm font-medium text-white/80 sm:text-base md:text-lg lg:max-w-[46rem]">
                      Ak ste ešte neriešili povinné oboznamovanie zamestnancov,{' '}
                      <br className="hidden lg:block" />
                      určite neprehliadnite našu jedinečnú platformu <em className="font-bold text-brand-orange">Complyo</em>.{' '}
                      <br className="hidden lg:block" />
                      Vďaka nám vyriešite <strong>legislatívne požiadavky GDPR rýchlo, efektívne a preukázateľne.</strong>
                    </p>
                  </>
                )}
                {slide.target.view === 'gdpr' && (
                  <>
                    <Heading className="landing-hero-title mb-6 text-[clamp(1.3rem,5.6vw,2.1rem)] font-black leading-[1.12] tracking-tight text-white drop-shadow-2xl sm:text-[2.5rem] lg:text-[3.25rem]">
                      <span className="block text-brand-orange">Neprehliadnite nový zákon</span>
                      <span className="block">o ochrane osobných údajov</span>
                    </Heading>
                    <p className="whitespace-pre-line text-sm sm:text-base md:text-lg text-white/80 font-medium mb-10 max-w-xl lg:max-w-[42rem] text-left border-l-[3px] border-brand-orange/50 pl-3">
                      {slide.description}
                    </p>
                  </>
                )}
                {slide.target.view === 'vop' && (
                  <>
                    <Heading className="landing-hero-title mb-6 text-[clamp(1.3rem,5.6vw,2.1rem)] font-black leading-[1.12] tracking-tight text-white drop-shadow-2xl sm:text-[2.5rem] lg:text-[3.25rem]">
                      <span className="block text-brand-orange">Chráňte svoj e-shop</span>
                      <span className="block">s novými VOP na mieru</span>
                    </Heading>
                    <p className="mb-10 max-w-xl border-l-[3px] border-brand-orange/50 pl-3 text-left text-sm font-medium text-white/80 sm:text-base md:text-lg lg:max-w-[46rem]">
                      {slide.description}
                    </p>
                  </>
                )}
              </div>
              );
            })}
            
            {/* Tlačidlá mimo slide kontajnera s fixnou pozíciou */}
            <div className="mt-4 grid grid-cols-2 gap-3 lg:pointer-events-none lg:absolute lg:inset-x-0 lg:top-[17.25rem] lg:mt-0 lg:flex lg:gap-5">
              <button 
                onClick={() => onNavigate(heroSlides[activeSlide].target.view, heroSlides[activeSlide].target.path)} 
                className="rounded-xl bg-white px-2 py-3.5 text-xs font-bold uppercase tracking-wider text-[#002b4e] shadow-lg transition-all hover:bg-brand-orange hover:text-white lg:pointer-events-auto lg:px-8 lg:py-4"
              >
                Pozrieť viac
              </button>
              <button 
                onClick={() => onNavigate('contact', '/kontakt')} 
                className="rounded-xl border border-white/20 bg-white/10 px-2 py-3.5 text-xs font-bold uppercase tracking-wider text-white backdrop-blur-md transition-all hover:bg-white/20 lg:pointer-events-auto lg:px-8 lg:py-4"
              >
                Konzultácia
              </button>
            </div>
          </div>
          
          {/* Mobilné service bubliny - mimo slide mapovania */}
          <div className="order-3 mt-7 border-t border-white/15 pt-5 lg:hidden">
            <div className="grid gap-2 sm:grid-cols-2">
              {/* GDPR bublina */}
              <div>
                <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-xl p-2.5 sm:p-3 shadow-lg hover:shadow-blue-500/25 hover:border-blue-500/30 transition-all cursor-pointer group hover:scale-102 hover:bg-white/10 animate-breathing" onClick={() => onNavigate('gdpr', '/gdpr')}>
                  <div className="flex items-center gap-3">
                    <img src="/landing_icons/gdpr.webp" alt="" className="w-8 h-8 object-contain group-hover:scale-110 transition-transform" />
                    <div className="min-w-0 flex-1">
                      <p className="text-white font-bold text-xs group-hover:text-blue-300 transition-colors">Ochrana osobných údajov | GDPR</p>
                      <p className="text-white/60 text-xs group-hover:text-white/80 transition-colors">Poradenstvo v oblasti ochrany údajov</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Obchodné podmienky bublina */}
              <div>
                <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-xl p-2.5 sm:p-3 shadow-lg hover:shadow-purple-500/25 hover:border-purple-500/30 transition-all cursor-pointer group hover:scale-102 hover:bg-white/10 animate-breathing" style={{ animationDelay: '0.5s' }} onClick={() => onNavigate('vop', '/vop')}>
                  <div className="flex items-center gap-3">
                    <img src="/landing_icons/vop.webp" alt="" className="w-8 h-8 object-contain group-hover:scale-110 transition-transform" />
                    <div className="min-w-0 flex-1">
                      <p className="text-white font-bold text-xs group-hover:text-purple-300 transition-colors">Obchodné podmienky | VOP</p>
                      <p className="text-white/60 text-xs group-hover:text-white/80 transition-colors">Podľa nového zákona 108/2024 Z.z.</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Poradenstvo bublina */}
              <div>
                <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-xl p-2.5 sm:p-3 shadow-lg hover:shadow-green-500/25 hover:border-green-500/30 transition-all cursor-pointer group hover:scale-102 hover:bg-white/10 animate-breathing" style={{ animationDelay: '1s' }} onClick={() => onNavigate('contact', '/kontakt')}>
                  <div className="flex items-center gap-3">
                    <img src="/landing_icons/kontrola esopu.webp" alt="" className="w-8 h-8 object-contain group-hover:scale-110 transition-transform" />
                    <div className="min-w-0 flex-1">
                      <p className="text-white font-bold text-xs group-hover:text-green-300 transition-colors">Bezplatná kontrola e-shopu</p>
                      <p className="text-white/60 text-xs group-hover:text-white/80 transition-colors">Spĺňate všetky legislatívne požiadavky?</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* AML bublina */}
              <div>
                <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-xl p-2.5 sm:p-3 shadow-lg hover:shadow-orange-500/25 hover:border-orange-500/30 transition-all cursor-pointer group hover:scale-102 hover:bg-white/10 animate-breathing" style={{ animationDelay: '1.5s' }} onClick={() => onNavigate('aml', '/aml')}>
                  <div className="flex items-center gap-3">
                    <img src="/landing_icons/aml.webp" alt="" className="w-8 h-8 object-contain group-hover:scale-110 transition-transform" />
                    <div className="min-w-0 flex-1">
                      <p className="text-white font-bold text-xs group-hover:text-orange-300 transition-colors">Anti Money Laundering | AML</p>
                      <p className="text-white/60 text-xs group-hover:text-white/80 transition-colors">Program vlastnej činnosti (§20)</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Školenia bublina */}
              <div>
                <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-xl p-2.5 sm:p-3 shadow-lg hover:shadow-pink-500/25 hover:border-pink-500/30 transition-all cursor-pointer group hover:scale-102 hover:bg-white/10 animate-breathing" style={{ animationDelay: '2s' }} onClick={() => onNavigate('trainings_info', '/skolenia')}>
                  <div className="flex items-center gap-3">
                    <img src="/landing_icons/skolenia complyo.webp" alt="" className="w-8 h-8 object-contain group-hover:scale-110 transition-transform" />
                    <div className="min-w-0 flex-1">
                      <p className="text-white font-bold text-xs group-hover:text-pink-300 transition-colors">GDPR školenia zamestnancov</p>
                      <p className="text-white/60 text-xs group-hover:text-white/80 transition-colors">Oboznamovacia povinnosť zamestnancov</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          {/* Mobile progress bar with 3 segments - positioned above title */}
          <div className="relative z-20 order-1 mb-10 flex h-8 items-center lg:hidden">
            <div className="flex gap-1">
              {heroSlides.map((_, i) => (
                <button 
                  key={i} 
                  onClick={() => goToSlide(i)}
                  className="w-8 h-1 bg-white/10 rounded-full overflow-hidden"
                >
                  <div 
                    className={`h-full rounded-full transition-all duration-100 ease-linear ${
                      i < activeSlide ? 'bg-brand-orange' : 
                      i === activeSlide ? 'bg-gradient-to-r from-brand-orange to-orange-400' : 
                      'bg-white/10'
                    }`}
                    style={{ 
                      width: i < activeSlide ? '100%' : 
                             i === activeSlide ? `${slideProgress}%` : 
                             '0%' 
                    }}
                  />
                </button>
              ))}
            </div>
            <button type="button" onClick={() => setSlidesPaused(paused => !paused)} className="group absolute left-0 top-[calc(50%+0.875rem)] inline-flex w-max flex-row-reverse max-w-[calc(100vw-2.5rem)] items-center gap-2 text-left text-xs font-normal text-white/70 hover:text-white">
              <span aria-hidden="true" className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-white/30 transition-colors group-hover:border-brand-orange group-hover:bg-white/10">
                {slidesPaused ? <Play size={14} fill="currentColor" /> : <Pause size={15} strokeWidth={2.75} />}
              </span>
              <span>{slidesPaused ? 'Pokračovať v automatickom prepínaní' : 'Pozastaviť automatické prepínanie'}</span>
            </button>
          </div>
          
          {/* Plávajúce bubliny na pravej strane */}
          <div className="hidden lg:block absolute right-8 top-1/2 -translate-y-1/2 h-auto">
            <div className="flex flex-col gap-4">
              {/* GDPR bublina */}
              <div>
                <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-4 shadow-xl hover:shadow-blue-500/25 hover:border-blue-500/30 transition-all cursor-pointer group hover:scale-105 hover:bg-white/10 animate-breathing" onClick={() => onNavigate('gdpr', '/gdpr')}>
                  <div className="flex items-center gap-3">
                    <img src="/landing_icons/gdpr.webp" alt="" className="w-10 h-10 object-contain group-hover:scale-110 transition-transform" />
                    <div>
                      <p className="text-white font-bold text-sm group-hover:text-blue-300 transition-colors">Ochrana osobných údajov | GDPR</p>
                      <p className="text-white/60 text-xs group-hover:text-white/80 transition-colors">Poradenstvo v oblasti ochrany údajov</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Obchodné podmienky bublina */}
              <div>
                <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-4 shadow-xl hover:shadow-purple-500/25 hover:border-purple-500/30 transition-all cursor-pointer group hover:scale-105 hover:bg-white/10 animate-breathing" style={{ animationDelay: '0.5s' }} onClick={() => onNavigate('vop', '/vop')}>
                  <div className="flex items-center gap-3">
                    <img src="/landing_icons/vop.webp" alt="" className="w-10 h-10 object-contain group-hover:scale-110 transition-transform" />
                    <div>
                      <p className="text-white font-bold text-sm group-hover:text-purple-300 transition-colors">Obchodné podmienky | VOP</p>
                      <p className="text-white/60 text-xs group-hover:text-white/80 transition-colors">Podľa nového zákona 108/2024 Z.z.</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Poradenstvo bublina */}
              <div>
                <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-4 shadow-xl hover:shadow-green-500/25 hover:border-green-500/30 transition-all cursor-pointer group hover:scale-105 hover:bg-white/10 animate-breathing" style={{ animationDelay: '1s' }} onClick={() => onNavigate('contact', '/kontakt')}>
                  <div className="flex items-center gap-3">
                    <img src="/landing_icons/kontrola esopu.webp" alt="" className="w-10 h-10 object-contain group-hover:scale-110 transition-transform" />
                    <div>
                      <p className="text-white font-bold text-sm group-hover:text-green-300 transition-colors">Bezplatná kontrola e-shopu</p>
                      <p className="text-white/60 text-xs group-hover:text-white/80 transition-colors">Spĺňate všetky legislatívne požiadavky?</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* AML bublina */}
              <div>
                <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-4 shadow-xl hover:shadow-orange-500/25 hover:border-orange-500/30 transition-all cursor-pointer group hover:scale-105 hover:bg-white/10 animate-breathing" style={{ animationDelay: '1.5s' }} onClick={() => onNavigate('aml', '/aml')}>
                  <div className="flex items-center gap-3">
                    <img src="/landing_icons/aml.webp" alt="" className="w-10 h-10 object-contain group-hover:scale-110 transition-transform" />
                    <div>
                      <p className="text-white font-bold text-sm group-hover:text-orange-300 transition-colors">Anti Money Laundering | AML</p>
                      <p className="text-white/60 text-xs group-hover:text-white/80 transition-colors">Program vlastnej činnosti (§20)</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Školenia bublina */}
              <div>
                <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-4 shadow-xl hover:shadow-pink-500/25 hover:border-pink-500/30 transition-all cursor-pointer group hover:scale-105 hover:bg-white/10 animate-breathing" style={{ animationDelay: '2s' }} onClick={() => onNavigate('trainings_info', '/skolenia')}>
                  <div className="flex items-center gap-3">
                    <img src="/landing_icons/skolenia complyo.webp" alt="" className="w-10 h-10 object-contain group-hover:scale-110 transition-transform" />
                    <div>
                      <p className="text-white font-bold text-sm group-hover:text-pink-300 transition-colors">GDPR školenia zamestnancov</p>
                      <p className="text-white/60 text-xs group-hover:text-white/80 transition-colors">Oboznamovacia povinnosť zamestnancov</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* CSS pre breathing efekt */}
          <style jsx="true">{`
            @keyframes breathing {
              0%, 100% {
                transform: scale(1);
              }
              50% {
                transform: scale(1.02);
              }
            }
            .animate-breathing {
              animation: breathing ease-in-out 4s infinite;
            }
          `}</style>

           {/* Progress bar with 3 segments */}
          <div className="absolute z-20 hidden h-8 items-center lg:bottom-[10.5rem] lg:left-8 lg:flex">
            <div className="flex gap-1">
              {heroSlides.map((_, i) => (
                <button 
                  key={i} 
                  onClick={() => goToSlide(i)}
                  className="w-10 h-1.5 bg-white/10 rounded-full overflow-hidden"
                >
                  <div 
                    className={`h-full rounded-full transition-all duration-100 ease-linear ${
                      i < activeSlide ? 'bg-brand-orange' : 
                      i === activeSlide ? 'bg-gradient-to-r from-brand-orange to-orange-400' : 
                      'bg-white/10'
                    }`}
                    style={{ 
                      width: i < activeSlide ? '100%' : 
                             i === activeSlide ? `${slideProgress}%` : 
                             '0%' 
                    }}
                  />
                </button>
              ))}
            </div>
            <button type="button" onClick={() => setSlidesPaused(paused => !paused)} className="group absolute left-0 top-[calc(50%+0.875rem)] inline-flex w-max flex-row-reverse max-w-[calc(100vw-2.5rem)] items-center gap-2 text-left text-xs font-normal text-white/70 hover:text-white">
              <span aria-hidden="true" className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-white/30 transition-colors group-hover:border-brand-orange group-hover:bg-white/10">
                {slidesPaused ? <Play size={14} fill="currentColor" /> : <Pause size={15} strokeWidth={2.75} />}
              </span>
              <span>{slidesPaused ? 'Pokračovať v automatickom prepínaní' : 'Pozastaviť automatické prepínanie'}</span>
            </button>
          </div>
        </div>

      </section>

      {/* Section 1: Školenia (formerly Platforma) */}
      <section id="platforma" className="bg-white relative overflow-hidden text-slate-900 pt-6 pb-10 sm:pb-12">
        <div id="light-particles-platform" className="absolute inset-0 z-0"></div>
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <section aria-labelledby="legislativa-title" className="py-9 sm:py-12">
            <div className="mx-auto max-w-5xl text-center">
              <p className="mb-2 flex items-center justify-center gap-3 text-[10px] font-bold uppercase tracking-[.27em] text-slate-600 sm:gap-5 sm:text-xs">
                <span aria-hidden="true" className="h-px w-8 bg-brand-orange sm:w-16" />
                Aktuálne legislatívne zmeny
                <span aria-hidden="true" className="h-px w-8 bg-brand-orange sm:w-16" />
              </p>
              <h2 id="legislativa-title" className="text-3xl font-black leading-tight tracking-tight text-brand-navy sm:text-4xl lg:text-5xl">
                Pripravte sa na dôležité <span className="text-brand-orange">legislatívne zmeny</span>
              </h2>
              <p className="mx-auto mt-3 max-w-4xl text-sm leading-relaxed text-slate-600 sm:text-base lg:text-lg">
                Nový zákon o ochrane osobných údajov, povinná registrácia do goAML a ďalšie aktuálne zmeny prinášajú nové povinnosti pre mnohé firmy. Pomôžeme vám splniť ich efektívne a bez zbytočných rizík.
              </p>
            </div>
            <div className="mt-6 grid gap-4 md:grid-cols-2">
              {[
                {
                  label: 'OD 1. JANUÁRA 2027', title: 'Nový zákon o ochrane osobných údajov',
                  text: 'Národná rada SR schválila nový zákon o ochrane osobných údajov, ktorý má v plnom rozsahu nahradiť zákon č. 18/2018 Z. z. Zistite, ako sa nová legislatíva dotkne vášho podnikania a s čím vám dokážeme pomôcť pri aktualizácii GDPR dokumentácie.',
                  link: 'Zistiť viac o novom zákone', href: '/gdpr', view: 'gdpr', warm: false,
                },
                {
                  label: 'NOVELA AML ZÁKONA', title: 'Povinná registrácia do goAML',
                  text: 'Novela AML zákona priniesla povinnú registráciu do systému goAML, rozšírené požiadavky na starostlivosť o klienta a ďalšie povinnosti. Pomôžeme vám nastaviť AML procesy a vypracovať alebo aktualizovať AML dokumentáciu na mieru vášmu podnikaniu.',
                  link: 'Zistiť viac o AML povinnostiach', href: '/aml', view: 'aml', warm: true,
                },
              ].map(({ label, title, text, link, href, view, warm }) => (
                <article key={href} className={`relative grid items-center overflow-hidden rounded-[20px] border p-5 shadow-sm sm:grid-cols-[3fr_2fr] md:grid-cols-1 lg:grid-cols-[3fr_2fr] lg:py-6 lg:pl-8 lg:pr-3 ${warm ? 'border-orange-100 bg-gradient-to-br from-white to-[#fff2e1]' : 'border-blue-100 bg-gradient-to-br from-[#fafcfe] to-[#e9f2fc]'}`}>
                  <div className="relative z-10 flex h-full flex-col items-start">
                  <p className={`inline-flex items-center gap-2 rounded-full border bg-white/70 px-3 py-1.5 text-[0.6875rem] font-semibold leading-none tracking-[0.12em] ${warm ? 'border-orange-200 text-orange-800' : 'border-blue-200 text-brand-navy'}`}>
                    <span aria-hidden="true" className={`h-1.5 w-1.5 shrink-0 rounded-full ${warm ? 'bg-brand-orange' : 'bg-[#356a9c]'}`} />
                    {label}
                  </p>
                  <h3 className="mt-2 text-2xl font-black leading-[1.12] tracking-tight text-[#0d2944] xl:text-[1.75rem]">{title}</h3>
                  <p className="mb-5 mt-3 text-sm leading-relaxed text-slate-600">{text}</p>
                  <a
                    href={href}
                    onClick={event => {
                      if (event.defaultPrevented || event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
                      event.preventDefault();
                      onNavigate(view, href);
                    }}
                    className="group mt-auto inline-flex items-center gap-3 rounded-[18px] bg-[#fa8c00] px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-orange-600"
                  >
                    {link}<ArrowRight size={17} className="shrink-0 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                  </a>
                  </div>
                  <div
                    aria-hidden="true"
                    className="pointer-events-none mx-auto mt-3 w-full max-w-[190px] bg-no-repeat [mask-image:radial-gradient(ellipse_at_center,black_52%,transparent_77%)] sm:mt-0 lg:max-w-none"
                    style={{
                      aspectRatio: warm ? '270 / 290' : '245 / 290',
                      backgroundImage: "url('/legislativa-ilustracie.png')",
                      backgroundSize: warm ? '563.7% auto' : '621.22% auto',
                      backgroundPosition: warm ? '95.45% 85.9%' : '39.15% 85.9%',
                    }}
                  />
                </article>
              ))}
            </div>
          </section>
          <div aria-hidden="true" className="relative mb-12 mt-3 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent lg:mb-16">
            <span className="absolute left-1/2 top-1/2 h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rotate-45 rounded-[1px] bg-brand-orange ring-4 ring-white" />
          </div>
          <div className="mx-auto max-w-6xl text-center">
            <p className="flex items-center justify-center gap-4 text-xs font-bold uppercase tracking-[.19em] text-slate-600 sm:text-sm">
              <span aria-hidden="true" className="h-px w-10 bg-brand-orange sm:w-16" />
              Naše služby
              <span aria-hidden="true" className="h-px w-10 bg-brand-orange sm:w-16" />
            </p>
            <h2 className="mt-4 text-3xl font-black leading-tight tracking-tight text-[#0a1930] sm:text-4xl lg:text-5xl">Vyberte si službu, <span className="text-brand-orange">ktorá vás zaujíma</span></h2>
            <p className="mt-3 text-base leading-relaxed text-slate-600 sm:text-lg">Komplexné riešenia v oblasti GDPR, AML, obchodných podmienok a školení zamestnancov.</p>
          </div>
          <div className="mt-9 grid gap-5 sm:grid-cols-2 lg:mt-12 lg:grid-cols-4 lg:gap-7 xl:gap-8">
            {[
              { illustrationX: 130, title: 'GDPR dokumentácia', text: 'Ochrana osobných údajov a dokumentácia na mieru podľa aktuálnej legislatívy.', link: 'GDPR služby', path: '/gdpr', view: 'gdpr' },
              { illustrationX: 575, title: 'AML dokumentácia', text: 'Program vlastnej činnosti a nastavenie AML povinností vo vašej firme.', link: 'AML služby', path: '/aml', view: 'aml' },
              { illustrationX: 1020, title: 'Obchodné podmienky', text: 'VOP a súvisiaca dokumentácia pre e-shopy podľa aktuálneho zákona.', link: 'Riešenia pre e-shopy', path: '/vop', view: 'vop' },
              { illustrationX: 1460, title: 'Školenia zamestnancov', text: 'Online školenia, evidencia a certifikáty v platforme Complyo.', link: 'GDPR školenia', path: '/skolenia', view: 'trainings_info' },
            ].map(({ illustrationX, title, text, link, path, view }, index) => (
              <a key={path} href={path} onClick={event => {
                if (event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
                event.preventDefault();
                onNavigate(view, path);
              }} className={`group relative isolate flex flex-col overflow-hidden rounded-[28px] border p-5 transition-shadow xl:p-7 ${index % 2 ? 'border-orange-100 bg-gradient-to-br from-[#fcf4e8] to-[#fdfaf6] shadow-[0_16px_32px_-18px_#d4ad86] hover:shadow-[0_20px_40px_-18px_#d4ad86]' : 'border-blue-100 bg-gradient-to-br from-[#ebf3fc] to-[#f7fafc] shadow-[0_16px_32px_-18px_#90a9cc] hover:shadow-[0_20px_40px_-18px_#90a9cc]'}`}>
                <span aria-hidden="true" className={`pointer-events-none absolute -bottom-12 -right-10 -z-10 h-24 w-40 -rotate-[28deg] rounded-full ${index % 2 ? 'bg-orange-100/70' : 'bg-blue-100/70'}`} />
                <div aria-hidden="true" className="mx-auto aspect-[33/20] w-full max-w-[330px] bg-no-repeat [mask-image:radial-gradient(ellipse_at_center,#000_52%,transparent_77%)]" style={{
                  backgroundImage: "url('/sluzby-ilustracie.png')",
                  backgroundSize: '581.82% auto',
                  backgroundPosition: `${illustrationX / 15.9}% 46.04%`,
                }} />
                <h3 className="mt-3 text-xl font-black leading-tight tracking-tight text-[#0a1930] xl:text-[1.4rem]">{title}</h3>
                <p className="mb-5 mt-2 text-sm leading-snug text-slate-600 xl:text-base">{text}</p>
                <span className={`mt-auto inline-flex items-center gap-2 self-start rounded-full border bg-white/40 px-4 py-2 text-sm font-black text-[#0a1930] group-hover:bg-white ${index % 2 ? 'border-orange-400' : 'border-[#7e98bb]'}`}>{link}<ArrowRight size={17} className="shrink-0 text-brand-orange transition-transform group-hover:translate-x-1" aria-hidden="true" /></span>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="home-complyo-desktop-title" className="relative hidden w-full overflow-hidden bg-[#fbfcfd] [container-type:inline-size] lg:block">
        <div className="relative aspect-[1920/819]">
          <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(ellipse_at_54%_85%,#dcebf7,transparent_39%)]" />
          <svg aria-hidden="true" viewBox="0 0 1920 819" className="pointer-events-none absolute inset-0 h-full w-full">
            <defs>
              <linearGradient id="complyo-panel-fill" x2="1" y2=".6">
                <stop stopColor="#002746" /><stop offset=".65" stopColor="#073553" /><stop offset="1" stopColor="#244d68" />
              </linearGradient>
              <linearGradient id="complyo-corner-fill" x2=".7" y2="1">
                <stop stopColor="#f8e6d3" stopOpacity=".6" /><stop offset="1" stopColor="#fff8ef" stopOpacity="0" />
              </linearGradient>
            </defs>
            <path d="M1920 0H1892L1640 201C1714 188 1827 178 1920 181Z" fill="url(#complyo-corner-fill)" />
            <path d="M1195 819C1324 730 1417 670 1535 686C1665 703 1780 789 1920 763V819Z" fill="#fff7ed" />
            <path d="M0 75L810 91C871 92 915 143 911 207C907 269 859 334 834 413L747 625C729 665 704 689 658 695L0 746Z" fill="url(#complyo-panel-fill)" />
            <path d="M0 626C37 670 81 713 119 735L0 746Z" fill="#99c0de" opacity=".08" />
          </svg>
          <div aria-hidden="true" className="absolute left-[42.5%] top-[21%] w-[18%] aspect-square rounded-full bg-gradient-to-br from-[#ffb358]/90 to-[#ff9016]/75" />
          <div aria-hidden="true" className="absolute left-[55.5%] top-[15%] h-[15%] w-[10.6%] bg-[radial-gradient(circle,#d7dee6_20%,transparent_24%)] bg-[length:1.26cqw_1.38cqw] opacity-75 [mask-image:radial-gradient(ellipse_at_55%_55%,black_22%,rgba(0,0,0,.65)_48%,transparent_78%)]" />
          <div aria-hidden="true" className="absolute left-[28%] top-[62%] h-[16%] w-[10%] bg-[radial-gradient(circle,#66839a_20%,transparent_24%)] bg-[length:1.3cqw_1.38cqw] opacity-40 [mask-image:radial-gradient(ellipse_at_55%_55%,black_24%,rgba(0,0,0,.65)_48%,transparent_79%)]" />

          <div className="absolute left-[6.6%] top-[20%] z-10 w-[27%] text-white">
            <p className="border-l-[3px] border-brand-orange pl-[.8cqw] text-[1.05cqw] font-bold uppercase tracking-[.15em]">Naša platforma</p>
            <h2 id="home-complyo-desktop-title" className="mt-[.75cqw] text-[4.15cqw] font-black italic leading-none tracking-tight text-brand-orange">Complyo</h2>
            <p className="mt-[1.25cqw] text-[2.24cqw] font-black leading-[1.1] tracking-tight">Školenia a evidencia povinností bez zbytočnej administratívy.</p>
            <p className="mt-[1.2cqw] text-[1.26cqw] leading-[1.42] text-[#c5d6e5]">Online platforma pre školenia a elektronické oboznamovanie zamestnancov.</p>
            <button type="button" onClick={() => onNavigate('trainings_info', '/skolenia')} className="mt-[1.6cqw] inline-flex items-center gap-[.75cqw] rounded-[.85cqw] bg-brand-orange px-[1.4cqw] py-[.68cqw] text-[.98cqw] font-bold text-white hover:bg-orange-600">
              Spoznať Complyo <ArrowRight className="h-[1.05cqw] w-[1.05cqw]" aria-hidden="true" />
            </button>
          </div>

          <img
            src="/complyo-sekcia-predloha.png"
            alt=""
            width={1920}
            height={819}
            loading="lazy"
            className="pointer-events-none absolute inset-0 z-[5] h-full w-full object-contain"
            style={{ clipPath: 'polygon(29% 76.6%, 35.4% 74.9%, 38% 30%, 38.6% 28.7%, 66.6% 25.8%, 67.7% 26.4%, 67.7% 28.3%, 65.6% 78%, 64.9% 80.1%, 61.5% 82.4%, 55% 83%, 44% 82.4%, 32.5% 80.9%, 29% 79%)' }}
          />
          <div ref={complyoScreenRef} aria-hidden="true" className="pointer-events-none absolute left-[38.8541667%] top-[30.8913309%] z-10 aspect-[540/365] w-[28.125%] origin-top-left overflow-hidden rounded-[.25cqw] bg-[#edf2f7]">
              <div className="absolute left-[8%] right-[8%] top-[12%] grid grid-cols-[26%_minmax(0,1fr)] items-start gap-[.65cqw] text-left text-[#102b44]">
                <div className="rounded-[.55cqw] bg-white px-[.55cqw] pb-[.55cqw] pt-[.5cqw]">
                  <div className="mb-[.8cqw] pr-[.2cqw] text-[1.02cqw] font-black italic tracking-tight text-brand-orange">Complyo</div>
                  <ul className="space-y-[.36cqw] text-[.62cqw] font-semibold">
                    {[
                      { label: 'Prehľad', Icon: Layout },
                      { label: 'Školenia', Icon: GraduationCap },
                      { label: 'Zamestnanci', Icon: Users },
                      { label: 'Certifikáty', Icon: FileCheck2 },
                      { label: 'Dokumenty', Icon: FileText },
                    ].map(({ label, Icon }, index) => (
                      <li key={label} className={`flex items-center gap-[.35cqw] rounded-[.25cqw] px-[.25cqw] py-[.22cqw] ${index === 0 ? 'bg-slate-100' : ''}`}>
                        <Icon className={`h-[.72cqw] w-[.72cqw] shrink-0 ${index === 0 ? 'text-brand-orange' : ''}`} />
                        {label}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="min-w-0 pt-[.6cqw]">
                  <p className="text-[1cqw] font-black">Prehľad školení</p>
                  <div className="mt-[.4cqw] grid grid-cols-2 gap-[.4cqw]">
                    {[['Zamestnanci', '48'], ['Absolvované školenia', '92 %']].map(([label, value]) => (
                      <div key={label} className="rounded-[.55cqw] bg-white p-[.55cqw]">
                        <p className="text-[.57cqw] font-semibold">{label}</p><p className="text-[1.58cqw] font-black leading-tight text-emerald-600">{value}</p>
                      </div>
                    ))}
                  </div>
                  <div className="mt-[.65cqw] space-y-[.65cqw] rounded-[.55cqw] bg-white p-[.65cqw]">
                    {[
                      { label: 'Manipulácia s osobnými údajmi', value: 92 },
                      { label: 'Bezpečnosť osobných údajov', value: 78 },
                      { label: 'Elektronické oboznamovanie', value: 70 },
                    ].map(({ label, value }) => (
                      <div key={label}>
                        <div className="mb-[.16cqw] flex justify-between gap-[.3cqw] text-[.65cqw] font-black"><span>{label}</span><span>{value} %</span></div>
                        <div className="h-[.48cqw] overflow-hidden rounded-full bg-[#eaf0f5]"><div className="h-full rounded-full bg-gradient-to-r from-[#ff8c00] to-[#ffab53]" style={{ width: `${value}%` }} /></div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
          </div>

          <ul className="absolute left-[70.8%] right-[2.7%] top-[21.4%] z-10">
            {[
              { Icon: GraduationCap, title: 'Online školenia', text: 'Dostupné kedykoľvek a odkiaľkoľvek.' },
              { Icon: Bell, title: 'Automatické pripomienky', text: 'Prehľad termínov na jednom mieste.' },
              { Icon: FileCheck2, title: 'Certifikáty a evidencia', text: 'Doklady o absolvovaní vždy poruke.' },
              { Icon: Users, title: 'Správa zamestnancov', text: 'Školenia celého tímu v jednom systéme.' },
            ].map(({ Icon, title, text }) => (
              <li key={title} className="relative flex min-h-[6.35cqw] items-start gap-[2.1cqw] pt-[1cqw] first:min-h-[5.45cqw] first:pt-0 not-first:before:absolute not-first:before:left-[6.5cqw] not-first:before:right-0 not-first:before:top-0 not-first:before:h-px not-first:before:bg-slate-200/90">
                <span className="grid h-[4cqw] w-[4cqw] shrink-0 place-items-center rounded-[1.1cqw] bg-[#fff8f1] text-brand-orange shadow-[0_.6cqw_1.4cqw_-0.65cqw_#92abc4]"><Icon className="h-[2.3cqw] w-[2.3cqw]" strokeWidth={2.2} aria-hidden="true" /></span>
                <div className="pt-[.35cqw]"><h3 className="text-[1.27cqw] font-black leading-tight tracking-tight text-brand-navy">{title}</h3><p className="mt-[.24cqw] text-[1cqw] leading-snug text-slate-600">{text}</p></div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="home-complyo-title" className="relative overflow-hidden bg-[#002b4e] px-6 py-10 text-white sm:py-12 lg:hidden">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_55%_80%,#125679,transparent_70%)]" aria-hidden="true" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-7 lg:grid-cols-[1fr_1.4fr_1fr]">
          <div>
            <p className="border-l-2 border-brand-orange pl-3 text-xs font-bold uppercase tracking-widest text-orange-300">Naša platforma</p>
            <h2 id="home-complyo-title" className="mt-2 text-4xl font-black italic tracking-tight text-brand-orange">Complyo</h2>
            <p className="mt-2 text-xl font-black leading-snug">Školenia a evidencia povinností bez zbytočnej administratívy.</p>
            <p className="mt-3 text-sm leading-relaxed text-white/80">Online platforma pre školenia a elektronické oboznamovanie zamestnancov.</p>
            <button type="button" onClick={() => onNavigate('trainings_info', '/skolenia')} className="mt-5 rounded-xl bg-brand-orange px-5 py-3 text-sm font-bold text-white hover:bg-orange-600">Spoznať Complyo</button>
          </div>
          <div className="relative mx-auto w-full max-w-xl rounded-2xl">
            <div className="mx-auto w-[94%] rounded-t-2xl border-4 border-slate-400 bg-slate-900 p-1.5 shadow-2xl">
              <img src="/complyo-platform-preview.webp" alt="Náhľad platformy Complyo" loading="lazy" className="block h-auto w-full rounded-md" />
            </div>
            <div aria-hidden="true" className="h-2.5 rounded-b-[50%] bg-gradient-to-b from-slate-300 via-slate-100 to-slate-500" />
          </div>
          <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
            {[
              { Icon: GraduationCap, title: 'Online školenia', text: 'Dostupné odkiaľkoľvek.' },
              { Icon: Clock, title: 'Automatické pripomienky', text: 'Prehľad termínov na jednom mieste.' },
              { Icon: FileCheck2, title: 'Certifikáty a evidencia', text: 'Doklady o absolvovaní vždy poruke.' },
              { Icon: Users, title: 'Správa zamestnancov', text: 'Školenia celého tímu v jednom systéme.' },
            ].map(({ Icon, title, text }) => (
              <li key={title} className="flex items-center gap-3">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-white/10 text-brand-orange"><Icon size={21} aria-hidden="true" /></span>
                <div><h3 className="text-sm font-bold">{title}</h3><p className="text-xs leading-relaxed text-white/75">{text}</p></div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="home-trust-title" className="relative overflow-hidden bg-white px-6 pb-12 pt-10 sm:pt-14">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_100%_40%,#fff5e8,transparent_27%),radial-gradient(ellipse_at_8%_100%,#e8f4ff,transparent_32%)]" />
        <div className="relative mx-auto max-w-7xl">
          <div className="grid items-start gap-8 lg:grid-cols-[1fr_2fr] lg:gap-10">
            <div>
              <p className="flex items-center gap-3 text-xs font-bold uppercase tracking-[.19em] text-slate-600 sm:gap-4 sm:text-sm">
                <span aria-hidden="true" className="h-px w-6 shrink-0 bg-brand-orange xl:w-10" />
                Prečo LORD’S BENISON?
                <span aria-hidden="true" className="h-px w-6 shrink-0 bg-brand-orange xl:w-10" />
              </p>
              <h2 id="home-trust-title" className="mt-5 text-3xl font-black leading-[1.08] tracking-tight text-brand-navy sm:text-4xl">Kompletný súlad s legislatívou <em className="block text-brand-orange">bez zbytočných rizík</em></h2>
              <p className="mt-5 max-w-md leading-relaxed text-slate-600">Získajte istotu, že vaše podnikanie spĺňa aktuálne požiadavky v oblastiach GDPR, AML a e-commerce. Postaráme sa o dokumentáciu, procesy aj praktickú implementáciu.</p>
            </div>
            <div className="lg:pt-5">
              <div className="grid gap-4 sm:grid-cols-3 sm:divide-x sm:divide-slate-200">
                <div className="flex items-center gap-3"><Users size={34} className="shrink-0 text-brand-orange" aria-hidden="true" /><div><strong className="block text-2xl font-black text-brand-orange lg:text-3xl">5 000+</strong><span className="text-slate-600">klientov</span></div></div>
                <div className="flex items-center gap-3 sm:pl-4"><Trophy size={34} className="shrink-0 text-brand-orange" aria-hidden="true" /><div><strong className="block text-2xl font-black text-brand-orange lg:text-3xl">10+ rokov</strong><span className="text-slate-600">praxe</span></div></div>
                <a href="https://www.google.com/search?q=LORD%27S+BENISON+s.r.o.+Reviews" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 font-bold text-brand-navy hover:underline sm:pl-4">
                  <img src="/google_icons.webp" alt="" className="h-9 w-9 shrink-0 object-contain" />
                  <span>Google recenzie <strong className="flex items-center gap-1 text-lg text-orange-700">5 / 5 <Star size={18} fill="currentColor" className="text-brand-orange" aria-hidden="true" /></strong></span>
                </a>
              </div>
              <ul className="mt-7 grid gap-5 border-t border-slate-200 pt-6 sm:grid-cols-3">
                {[
                  { Icon: Target, title: 'Riešenia na mieru', text: 'Prispôsobené vašej firme a odvetviu.' },
                  { Icon: RefreshCw, title: 'Aktualizácia a podpora', text: 'Sledujeme zmeny legislatívy a držíme vás v súlade.' },
                  { Icon: Handshake, title: 'Ľudský a férový prístup', text: 'Odbornosť, zrozumiteľnosť a dlhodobá spolupráca.' },
                ].map(({ Icon, title, text }) => (
                  <li key={title}>
                    <span className="grid h-14 w-14 place-items-center rounded-2xl bg-[#edf4f9] text-brand-orange"><Icon size={28} aria-hidden="true" /></span>
                    <h3 className="mt-3 text-lg font-black leading-tight text-brand-navy">{title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600 sm:text-base">{text}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div className="consultation-banner mt-16 lg:mt-[72px]">
            <svg aria-hidden="true" className="consultation-banner__waves" viewBox="0 0 1280 112" preserveAspectRatio="none">
              <defs>
                <linearGradient id="consultation-wave" x2="1" y2=".25" gradientUnits="objectBoundingBox">
                  <stop stopColor="#477a9a" stopOpacity="0" />
                  <stop offset=".76" stopColor="#477a9a" stopOpacity=".17" />
                  <stop offset="1" stopColor="#6597b6" stopOpacity=".08" />
                </linearGradient>
              </defs>
              <path fill="url(#consultation-wave)" d="M302 112C486 119 568 76 717 58c172-22 250 26 370 10 92-12 138-52 193-48v92Z" />
              <path fill="url(#consultation-wave)" opacity=".75" d="M552 112c152-5 212-51 339-42 130 10 177 44 281 17 42-11 77-29 108-38v63Z" />
              <g fill="#b3d5eb" opacity=".23">
                <circle cx="1053" cy="27" r="1" />
                <circle cx="1090" cy="40" r=".7" />
                <circle cx="1195" cy="22" r="1" />
                <circle cx="1229" cy="39" r=".8" />
                <circle cx="1248" cy="64" r="1.1" />
              </g>
            </svg>
            <span className="consultation-banner__icon" aria-hidden="true">
              <Headset size={31} strokeWidth={1.7} />
            </span>
            <div className="consultation-banner__copy">
              <h3>Neviete, ktoré povinnosti sa vás týkajú?</h3>
              <p>Spoločne to prejdeme a pripravíme pre vás ten správny postup.</p>
            </div>
            <button type="button" onClick={() => onNavigate('contact', '/kontakt')} className="consultation-banner__button">
              Dohodnúť konzultáciu <ArrowRight size={19} aria-hidden="true" />
            </button>
            <svg aria-hidden="true" className="consultation-banner__art" viewBox="1693 200 278 263">
              <defs>
                <clipPath id="consultation-checklist-clip">
                  <path d="M1746 218c3-10 14-18 25-16l153 23c13 3 23 16 21 32l-18 63c10 9 23 14 35 17 8 2 9 8 7 17l-7 32c-7 34-39 64-67 74-11 4-21 1-28-9l-154-24c-7-1-10-6-11-11-7-5-9-12-6-22Z" />
                </clipPath>
              </defs>
              <image href="/konzultacia-checklist.png" width="2172" height="724" clipPath="url(#consultation-checklist-clip)" />
            </svg>
          </div>
        </div>
      </section>

      {/* Testimonials Carousel */}
      <section className="relative overflow-hidden bg-white pb-12 pt-6 text-left sm:pb-16 sm:pt-8">
        <div className="max-w-7xl mx-auto px-6">
          <div className="mb-7 text-center sm:mb-9">
            <p className="flex items-center justify-center gap-4 text-xs font-bold uppercase tracking-[.19em] text-slate-600 sm:text-sm">
              <span aria-hidden="true" className="h-px w-10 bg-brand-orange sm:w-16" />
              Referencie
              <span aria-hidden="true" className="h-px w-10 bg-brand-orange sm:w-16" />
            </p>
            <h2 className="mt-2 text-3xl font-black leading-tight tracking-tight text-brand-navy sm:text-4xl">Dôvera našich klientov</h2>
          </div>
          
          {/* Carousel Container */}
          <div className="relative">
            {/* Navigation Arrows */}
            <button 
              onClick={prevTestimonial}
              className="absolute -left-6 md:-left-20 top-1/2 -translate-y-1/2 z-20 p-3 text-brand-orange hover:text-brand-orange/80 md:p-4 md:bg-white/90 md:backdrop-blur-sm md:rounded-full md:shadow-lg md:hover:bg-white md:hover:scale-110 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
              aria-label="Predchádzajúca recenzia"
            >
              <ChevronLeft size={24} className="md:w-6 md:h-6" />
            </button>
            <button 
              onClick={nextTestimonial}
              className="absolute -right-6 md:-right-20 top-1/2 -translate-y-1/2 z-20 p-3 text-brand-orange hover:text-brand-orange/80 md:p-4 md:bg-white/90 md:backdrop-blur-sm md:rounded-full md:shadow-lg md:hover:bg-white md:hover:scale-110 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
              aria-label="Ďalšia recenzia"
            >
              <ChevronRight size={24} className="md:w-6 md:h-6" />
            </button>

            {/* Testimonials Slider */}
            <div 
              className="relative overflow-hidden"
              onTouchStart={handleTouchStart}
              onTouchMove={handleTouchMove}
              onTouchEnd={handleTouchEnd}
            >
              <div 
                className="flex transition-transform duration-500 ease-in-out"
                style={{ transform: `translateX(-${currentTestimonialIndex * (isMobileViewport() ? 100 : 33.333)}%)` }}
              >
                {testimonials.map((t, i) => (
                  <div key={i} className="w-full md:w-1/3 flex-shrink-0 px-3">
                    <div className="bg-slate-50 p-6 rounded-[3rem] border border-slate-100 relative group transition-all duration-300 text-left h-full">
                      <div className="absolute inset-0 rounded-[3rem] bg-gradient-to-br from-brand-orange/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                      <div className="relative z-10 space-y-4 text-left">
                        {/* Logo and stars on top */}
                        <div className="flex flex-col items-center space-y-3">
                          <div className="w-20 h-14 bg-white rounded-xl flex items-center justify-center border border-slate-200 overflow-hidden">
                            {t.logoUrl ? (
                              <img src={t.logoUrl} alt={`${t.name} logo`} className="w-[90%] h-[90%] object-contain" style={{maxWidth: '120%', maxHeight: '120%'}} />
                            ) : (
                              <div className="w-full h-full bg-brand-navy rounded-2xl flex items-center justify-center text-white font-black text-lg">
                                {t.avatar}
                              </div>
                            )}
                          </div>
                          <div className="flex gap-1">
                            {[...Array(5)].map((_, i) => <Star key={i} size={14} className="fill-brand-gold text-brand-gold" />)}
                          </div>
                        </div>
                        
                        {/* Testimonial text with line clamping */}
                        <div className="text-center">
                          <p className={`text-slate-600 font-medium leading-relaxed text-sm ${!expandedTestimonials[i] ? 'line-clamp-4' : ''}`}>
                            "{t.text}"
                          </p>
                          <button 
                            onClick={() => toggleTestimonial(i)}
                            className="text-brand-orange font-medium text-sm mt-2 hover:text-brand-orange/80 transition-colors"
                          >
                            {expandedTestimonials[i] ? 'Zobraziť menej ▲' : 'Zobraziť viac ▼'}
                          </button>
                        </div>
                        
                        {/* Name and company */}
                        <div className="text-center pt-4 border-t border-slate-100">
                          <h4 className="font-bold text-brand-navy text-sm">{t.name}</h4>
                          <p className="text-xs text-slate-400 font-medium">{t.role}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Dots Indicator */}
            <div className="flex justify-center gap-2 mt-8">
              {Array.from({ length: Math.max(1, testimonials.length - 2) }).map((_, i) => (
                <button
                  key={i}
                  onClick={() => goToTestimonial(i)}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    currentTestimonialIndex === i 
                      ? 'w-8 bg-brand-orange shadow-[0_0_10px_rgba(247,148,29,0.5)]' 
                      : 'w-2 bg-slate-300 hover:bg-slate-400'
                  }`}
                  aria-label={`Prejsť na skupinu recenzií ${i + 1}`}
                />
              ))}
            </div>

            {/* Testimonial Counter */}
            <div className="text-center mt-4">
              <p className="text-sm text-slate-500 font-medium">
                Strana {currentTestimonialIndex + 1} / {Math.max(1, testimonials.length - 2)}
              </p>
            </div>
          </div>
        </div>
      </section>

      <LatestArticles />

      <footer id="footer-info" className="landing-footer relative isolate overflow-hidden border-t border-white/5 text-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 pt-14 sm:pt-16 lg:pt-20 pb-28 sm:pb-8 relative z-10">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[1.35fr_.9fr_1fr_1fr] gap-10 lg:gap-14 pb-14">
            <div className="flex flex-col items-center text-center">
              <img src={LOGO_WHITE} alt="LORD'S BENISON" className="w-[245px] max-w-full h-auto object-contain mb-6 opacity-95" />
              <div className="flex items-center justify-center gap-3 mb-6">
                {[{ href: 'https://www.facebook.com', Icon: Facebook, label: 'Facebook' }, { href: 'https://www.linkedin.com', Icon: Linkedin, label: 'LinkedIn' }, { href: 'https://www.instagram.com', Icon: Instagram, label: 'Instagram' }].map(({ href, Icon, label }) => (
                  <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label} className="w-9 h-9 rounded-lg border border-white/10 text-white/45 flex items-center justify-center hover:text-white hover:border-brand-orange/50 hover:bg-brand-orange/10 transition-all">
                    <Icon size={16} />
                  </a>
                ))}
              </div>
              <button onClick={onRegister} className="group inline-flex items-center gap-3 rounded-lg border border-brand-orange/65 bg-brand-orange/[0.08] px-5 py-3 text-sm font-semibold text-white transition-all hover:border-brand-orange hover:bg-brand-orange/[0.15] hover:shadow-[0_0_22px_rgba(247,148,29,0.12)]">
                Chcem sa registrovať
                <ArrowRight size={16} className="text-brand-orange/80 transition-transform group-hover:translate-x-0.5" />
              </button>
            </div>

            <div className="text-left">
              <h4 className="text-brand-orange text-xs font-semibold uppercase tracking-[.13em] mb-6 after:block after:mt-3 after:h-px after:w-9 after:bg-brand-orange/45">Dôležité informácie</h4>
              <div className="space-y-3.5 text-sm">
                <button onClick={() => onNavigate('trainings_info', '/skolenia')} className="block text-white/65 hover:text-white transition-colors">Školenia a cenník</button>
                <button onClick={() => onNavigate('gdpr', '/gdpr')} className="block text-white/65 hover:text-white transition-colors">GDPR dokumentácia</button>
                <button onClick={() => onNavigate('vop', '/vop')} className="block text-white/65 hover:text-white transition-colors">Obchodné podmienky</button>
                <button onClick={() => onNavigate('aml', '/aml')} className="block text-white/65 hover:text-white transition-colors">AML dokumentácia</button>
                <button onClick={() => onNavigate('blog', '/blog')} className="block text-white/65 hover:text-white transition-colors">Odborný blog</button>
              </div>
            </div>

            <div className="text-left">
              <h4 className="text-brand-orange text-xs font-semibold uppercase tracking-[.13em] mb-6 after:block after:mt-3 after:h-px after:w-9 after:bg-brand-orange/45">Kontakt</h4>
              <div className="space-y-5">
                <a href="mailto:sluzby@lordsbenison.eu" className="flex gap-3 group">
                  <Mail size={18} className="text-white/30 mt-0.5 group-hover:text-brand-orange transition-colors" />
                  <span><span className="block text-[10px] uppercase tracking-[.16em] text-white/30 font-bold mb-1">E-mail</span><span className="text-sm text-white/75 group-hover:text-white">sluzby@lordsbenison.eu</span></span>
                </a>
                <a href="tel:+421948225713" className="flex gap-3 group">
                  <Phone size={18} className="text-white/30 mt-0.5 group-hover:text-brand-orange transition-colors" />
                  <span><span className="block text-[10px] uppercase tracking-[.16em] text-white/30 font-bold mb-1">Telefón</span><span className="text-sm text-white/75 group-hover:text-white">+421 948 225 713</span></span>
                </a>
                <div className="flex gap-3">
                  <Clock size={18} className="text-white/30 mt-0.5" />
                  <span><span className="block text-[10px] uppercase tracking-[.16em] text-white/30 font-bold mb-1">Pracovná doba</span><span className="text-sm text-white/75">Po – Pi, 08:00 – 16:30</span></span>
                </div>
              </div>
            </div>

            <div className="text-left">
              <h4 className="text-brand-orange text-xs font-semibold uppercase tracking-[.13em] mb-6 after:block after:mt-3 after:h-px after:w-9 after:bg-brand-orange/45">Prevádzkovateľ</h4>
              <div className="flex gap-3 mb-5">
                <Building2 size={18} className="text-white/30 mt-0.5" />
                <div><p className="text-sm font-bold text-white/90">LORD'S BENISON s.r.o.</p><p className="text-sm leading-6 text-white/50 mt-2">M. Nandrássyho 654/10<br/>050 01 Revúca</p></div>
              </div>
              <div className="flex gap-3 mb-6">
                <MapPin size={18} className="text-white/30 mt-0.5" />
                <p className="text-xs leading-6 text-white/40">IČO: 52404901<br/>DIČ: 2121022992<br/>IČ DPH: SK2121022992</p>
              </div>
            </div>
          </div>

          <div className="border-t border-white/10 pt-7">
            <div className="flex flex-wrap justify-start gap-x-6 gap-y-2 text-xs text-left">
              <a href="/zasady-ochrany-osobnych-udajov-gdpr.html" target="_blank" rel="noopener noreferrer" className="text-white/35 hover:text-white transition-colors">Ochrana osobných údajov</a>
              <a href="/podmienky-pouzivania.html" target="_blank" rel="noopener noreferrer" className="text-white/35 hover:text-white transition-colors">Podmienky používania</a>
              <a href="https://www.lordsbenison.sk" target="_blank" rel="noopener noreferrer" className="text-brand-orange/80 hover:text-brand-orange transition-colors">lordsbenison.sk</a>
              <a href="https://www.moja-stavba.sk" target="_blank" rel="noopener noreferrer" className="text-brand-orange/80 hover:text-brand-orange transition-colors">moja-stavba.sk</a>
            </div>
          </div>
        </div>
      </footer>


      <CookieConsent showReopenButton />
    </div>
  );
};
