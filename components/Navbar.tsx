import React, { useState, useEffect } from 'react';
import { TRANSLATIONS } from '../constants.tsx';

interface NavbarProps {
  lang: 'es' | 'en';
}

const Navbar: React.FC<NavbarProps> = ({ lang }) => {
  const [scrolled, setScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const t = TRANSLATIONS[lang];

  useEffect(() => {
    const handleScroll = () => {
      window.requestAnimationFrame(() => {
        setScrolled(window.scrollY > 50);
      });
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    setIsMobileMenuOpen(false);

    if (id === 'inicio') {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
      return;
    }

    const element = document.getElementById(id);
    if (element) {
      const offset = 100; // Offset for fixed header
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.scrollY - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-700 ${scrolled ? 'bg-[#031510]/95 backdrop-blur-md py-4 shadow-lg border-b border-white/5' : 'bg-transparent py-8'}`}>
      <div className="container mx-auto px-6 flex justify-between items-center">
        <a 
          href="#inicio"
          onClick={(e) => scrollToSection(e, 'inicio')}
          className="relative z-50 flex items-center gap-5 group cursor-pointer"
        >
          <div className="relative h-14 w-14 flex items-center justify-center">
            <img 
              src="https://i.imgur.com/lOLoFsO.png" 
              alt="Logo" 
              className={`h-full w-auto object-contain transition-all duration-700 ${scrolled ? 'scale-100' : 'scale-110'}`}
            />
          </div>
          
          <div className="flex flex-col justify-center">
            <span className={`text-lg md:text-xl font-black tracking-widest uppercase transition-all text-white leading-none mb-1`}>COSTA RICA TRIPS GREEN</span>
            <span className={`mono text-xs uppercase font-black tracking-widest transition-all ${scrolled ? 'text-emerald-400' : 'text-emerald-300 opacity-100'}`}>{lang === 'es' ? 'Guía certificado por el ICT' : 'ICT Certified Guide'}</span>
          </div>
        </a>
        
        {/* Desktop Menu */}
        <div className="hidden lg:flex items-center gap-10">
          {[
            { name: t.nav.home, id: 'inicio' },
            { name: t.nav.about, id: 'sobre-nosotros' },
            { name: t.nav.expeditions, id: 'expediciones' }
          ].map((item) => (
            <a 
              key={item.id} 
              href={`#${item.id}`}
              onClick={(e) => scrollToSection(e, item.id)}
              className={`text-sm font-black uppercase tracking-[0.25em] transition-all relative group/link ${scrolled ? 'text-white/90 hover:text-emerald-400' : 'text-white hover:text-emerald-300'}`}
            >
              {item.name}
              <span className="absolute -bottom-2 left-0 w-0 h-[2px] bg-emerald-500 transition-all duration-300 group-hover/link:w-full"></span>
            </a>
          ))}

          <a 
            href={`https://wa.me/50684039580`}
            target="_blank"
            rel="noopener noreferrer"
            className={`px-8 py-3 text-sm font-black uppercase tracking-widest transition-all border-2 ${scrolled ? 'bg-emerald-600 text-white border-emerald-600 hover:bg-emerald-500 shadow-md hover:scale-105' : 'bg-white/10 text-white border-white/30 hover:bg-white hover:text-emerald-950 hover:border-white'}`}
          >
            {t.nav.consult}
          </a>
        </div>

        {/* Mobile Menu Button */}
        <div className="lg:hidden flex items-center gap-4">
          <div 
            className="flex flex-col gap-2 cursor-pointer relative z-50 p-2"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            <div className={`w-10 h-0.5 bg-white transition-all duration-300 origin-center ${isMobileMenuOpen ? 'rotate-45 translate-y-2.5' : ''}`}></div>
            <div className={`w-7 h-0.5 bg-white ml-auto transition-all duration-300 ${isMobileMenuOpen ? 'opacity-0' : 'opacity-100'}`}></div>
            <div className={`w-10 h-0.5 bg-white transition-all duration-300 origin-center ${isMobileMenuOpen ? '-rotate-45 -translate-y-2.5' : ''}`}></div>
          </div>
        </div>

        {/* Mobile Menu Overlay */}
        <div className={`fixed inset-0 bg-[#031510] z-40 flex flex-col items-center justify-center transition-all duration-500 ${isMobileMenuOpen ? 'opacity-100 visible' : 'opacity-0 invisible pointer-events-none'}`}>
           <div className="absolute inset-0 bg-[url('https://i.imgur.com/GfncniS.jpeg')] opacity-10 bg-cover bg-center pointer-events-none"></div>
           <div className="absolute inset-0 bg-gradient-to-b from-[#031510] via-transparent to-[#031510] pointer-events-none"></div>
           
           <div className="flex flex-col gap-12 relative z-10 text-center">
              {[
                { name: t.nav.home, id: 'inicio' },
                { name: t.nav.about, id: 'sobre-nosotros' },
                { name: t.nav.expeditions, id: 'expediciones' }
              ].map((item) => (
                <a 
                  key={item.id} 
                  href={`#${item.id}`}
                  onClick={(e) => scrollToSection(e, item.id)}
                  className="text-4xl font-black uppercase tracking-widest text-white hover:text-emerald-400 transition-colors"
                >
                  {item.name}
                </a>
              ))}
              <a 
                href={`https://wa.me/50684039580`}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-12 px-12 py-6 bg-emerald-600 text-white font-black uppercase tracking-widest text-base border-2 border-emerald-500/50 shadow-[0_0_30px_rgba(16,185,129,0.4)] hover:bg-emerald-500 transition-all"
              >
                {t.nav.consultWhatsapp}
              </a>
           </div>
        </div>

      </div>
    </nav>
  );
};

export default Navbar;