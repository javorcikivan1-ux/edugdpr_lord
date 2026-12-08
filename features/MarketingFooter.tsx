import React from 'react';
import { ArrowRight, Building2, Clock, Facebook, Instagram, Linkedin, Mail, MapPin, Phone } from 'lucide-react';

const LOGO_WHITE = '/biele.png';

type MarketingFooterProps = {
  onNavigate: (view: string, path: string) => void;
  onRegister: () => void;
};

export const MarketingFooter: React.FC<MarketingFooterProps> = ({ onNavigate, onRegister }) => (
  <footer id="footer-info" className="landing-footer relative isolate overflow-hidden border-t border-white/5 text-white">
    <div className="max-w-7xl mx-auto px-6 lg:px-10 pt-14 sm:pt-16 lg:pt-20 pb-28 sm:pb-8 relative z-10">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[1.35fr_.9fr_1fr_1fr] gap-10 lg:gap-14 pb-14">
        <div className="flex flex-col items-center text-center">
          <img src={LOGO_WHITE} alt="LORD'S BENISON" className="w-[245px] max-w-full h-auto object-contain mb-6 opacity-95" />
          <div className="flex items-center justify-center gap-3 mb-6">
            {[{ href: 'https://www.facebook.com', Icon: Facebook, label: 'Facebook' }, { href: 'https://www.linkedin.com', Icon: Linkedin, label: 'LinkedIn' }, { href: 'https://www.instagram.com', Icon: Instagram, label: 'Instagram' }].map(({ href, Icon, label }) => (
              <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label} className="w-9 h-9 rounded-lg border border-white/10 text-white/45 flex items-center justify-center hover:text-white hover:border-brand-orange/50 hover:bg-brand-orange/10 transition-all"><Icon size={16} /></a>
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
            <a href="mailto:sluzby@lordsbenison.eu" className="flex gap-3 group"><Mail size={18} className="text-white/30 mt-0.5 group-hover:text-brand-orange transition-colors" /><span><span className="block text-[10px] uppercase tracking-[.16em] text-white/30 font-bold mb-1">E-mail</span><span className="text-sm text-white/75 group-hover:text-white">sluzby@lordsbenison.eu</span></span></a>
            <a href="tel:+421948225713" className="flex gap-3 group"><Phone size={18} className="text-white/30 mt-0.5 group-hover:text-brand-orange transition-colors" /><span><span className="block text-[10px] uppercase tracking-[.16em] text-white/30 font-bold mb-1">Telefón</span><span className="text-sm text-white/75 group-hover:text-white">+421 948 225 713</span></span></a>
            <div className="flex gap-3"><Clock size={18} className="text-white/30 mt-0.5" /><span><span className="block text-[10px] uppercase tracking-[.16em] text-white/30 font-bold mb-1">Pracovná doba</span><span className="text-sm text-white/75">Po – Pi, 08:00 – 16:30</span></span></div>
          </div>
        </div>

        <div className="text-left">
          <h4 className="text-brand-orange text-xs font-semibold uppercase tracking-[.13em] mb-6 after:block after:mt-3 after:h-px after:w-9 after:bg-brand-orange/45">Prevádzkovateľ</h4>
          <div className="flex gap-3 mb-5"><Building2 size={18} className="text-white/30 mt-0.5" /><div><p className="text-sm font-bold text-white/90">LORD'S BENISON s.r.o.</p><p className="text-sm leading-6 text-white/50 mt-2">M. Nandrássyho 654/10<br/>050 01 Revúca</p></div></div>
          <div className="flex gap-3 mb-6"><MapPin size={18} className="text-white/30 mt-0.5" /><p className="text-xs leading-6 text-white/40">IČO: 52404901<br/>DIČ: 2121022992<br/>IČ DPH: SK2121022992</p></div>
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
);
