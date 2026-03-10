import { useState, useEffect, useRef } from 'react';
import { Menu } from 'lucide-react';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { useScroll, motion } from 'framer-motion';
import { useI18n, useT, type Locale } from '@/i18n/context';

const languages: { code: Locale; label: string; flag: string; display: string }[] = [
  { code: 'br', label: 'Português', flag: '🇧🇷', display: 'br' },
  { code: 'en', label: 'English', flag: '🇺🇸', display: 'en' },
  { code: 'es', label: 'Español', flag: '🇪🇸', display: 'es' },
];

const LangDropdown = () => {
  const [open, setOpen] = useState(false);
  const { locale, setLocale } = useI18n();
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const close = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener('mousedown', close);
    return () => document.removeEventListener('mousedown', close);
  }, []);

  return (
    <div ref={ref} className="relative">
      <button
        onClick={() => setOpen(!open)}
        className="text-[15px] font-normal text-[#425466] hover:text-[#061b31] transition-colors"
      >
        {languages.find((l) => l.code === locale)?.display ?? 'br'}
      </button>
      {open && (
        <div className="absolute right-0 top-full mt-1 bg-white border border-gray-200 rounded-lg shadow-lg py-1 min-w-[150px] z-50">
          {languages.map((l) => (
            <button
              key={l.code}
              onClick={() => {
                setLocale(l.code);
                setOpen(false);
              }}
              className={`w-full text-left px-3 py-2 text-[14px] flex items-center gap-2.5 hover:bg-gray-50 transition-colors ${
                l.code === locale ? 'text-[#7C3AED] font-medium' : 'text-[#425466]'
              }`}
            >
              <span className="text-[16px]">{l.flag}</span>
              {l.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

const navLinks = [
  { key: 'nav_como_funciona', href: '#como-funciona' },
  { key: 'nav_resultados', href: '#resultados' },
  { key: 'nav_precos', href: '#pricing' },
  { key: 'nav_faq', href: '#faq' },
];

const OrientoNavbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const { t } = useT('navbar');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const id = href.replace('#', '');
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
    setMobileOpen(false);
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 h-[57px] md:h-[76px] ${
        scrolled ? 'backdrop-blur-xl bg-white/80 border-b border-gray-200/60 shadow-sm' : 'bg-transparent'
      }`}
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-[62px] h-full">
        <div className="flex items-center justify-between h-full">
          {/* Logo */}
          <a href="/oriento" className="font-aldrich text-[22px] text-[#061b31] tracking-tight flex-shrink-0">
            oriento
          </a>

          {/* Links centralizados - Desktop */}
          <div className="hidden lg:flex items-center gap-7 flex-1 justify-center">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className="text-[15px] font-normal text-[#425466] hover:text-[#061b31] transition-colors"
              >
                {t(link.key)}
              </a>
            ))}
          </div>

          {/* CTAs direita - Desktop */}
          <div className="hidden lg:flex items-center gap-3 flex-shrink-0">
            <LangDropdown />
            <a
              href="/login"
              className="text-[15px] font-normal text-[#425466] hover:text-[#061b31] transition-colors px-3 py-2"
            >
              {t('cta_entrar')}
            </a>
            <a
              href="#pricing"
              onClick={(e) => handleNavClick(e, '#pricing')}
              className="text-[14px] font-normal text-white bg-gradient-to-r from-[#6E71F9] via-[#8B5CF6] to-[#7C3AED] hover:opacity-90 rounded-[4px] px-4 py-1.5 transition-opacity"
            >
              {t('cta_comecar')}
            </a>
          </div>

          {/* Hamburger mobile */}
          <div className="lg:hidden">
            <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
              <SheetTrigger asChild>
                <button className="text-[#061b31] p-2">
                  <Menu className="w-6 h-6" />
                </button>
              </SheetTrigger>
              <SheetContent side="right" className="bg-white border-gray-200 w-[300px]">
                <div className="flex flex-col gap-1 mt-8">
                  <div className="font-aldrich text-[20px] text-[#061b31] mb-6">oriento</div>
                  {navLinks.map((link) => (
                    <a
                      key={link.href}
                      href={link.href}
                      onClick={(e) => handleNavClick(e, link.href)}
                      className="text-[16px] text-[#425466] hover:text-[#061b31] transition-colors py-2.5 px-2 rounded-md hover:bg-gray-50"
                    >
                      {t(link.key)}
                    </a>
                  ))}
                  <hr className="border-gray-200 my-4" />
                  <a
                    href="/login"
                    className="text-[16px] text-[#425466] hover:text-[#061b31] transition-colors py-2.5 px-2"
                  >
                    {t('cta_entrar')}
                  </a>
                  <a
                    href="#pricing"
                    onClick={(e) => handleNavClick(e, '#pricing')}
                    className="mt-2 text-center text-[15px] font-normal text-white bg-gradient-to-r from-[#6E71F9] via-[#8B5CF6] to-[#7C3AED] hover:opacity-90 rounded-[4px] px-5 py-3 transition-opacity"
                  >
                    {t('cta_comecar')}
                  </a>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>

      {/* Barra de progresso de scroll */}
      <motion.div
        className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-[#6E71F9] via-[#8B5CF6] to-[#7C3AED] origin-left"
        style={{ scaleX: scrollYProgress }}
      />
    </nav>
  );
};

export default OrientoNavbar;
