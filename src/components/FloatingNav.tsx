import { useEffect, useState } from 'react';
import { Heart, Menu, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';

const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'reasons', label: 'Reasons' },
  { id: 'gallery', label: 'Gallery' },
  { id: 'letters', label: 'Letters' },
  { id: 'wishes', label: 'Wishes' },
  { id: 'birthday-letter', label: 'Birthday Letter' },
];

export function FloatingNav() {
  const [activeId, setActiveId] = useState('home');
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 80);

      let current = 'home';
      for (const item of NAV_ITEMS) {
        const el = document.getElementById(item.id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 200) {
            current = item.id;
          }
        }
      }
      setActiveId(current);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollToSection = (id: string) => {
    setMobileOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <>
      <header className="fixed top-4 left-1/2 z-50 hidden -translate-x-1/2 md:block">
        <nav
          aria-label="Primary navigation"
          className={`flex items-center gap-1 rounded-full border px-2 py-1.5 transition-all duration-300 backdrop-blur-md ${
            scrolled
              ? 'border-[#72172E]/30 bg-[#FFF7F2]/92 shadow-lg'
              : 'border-[#72172E]/20 bg-[#FFF7F2]/80 shadow-sm'
          }`}
        >
          <span className="flex items-center gap-1.5 pl-3 pr-2 font-serif text-sm font-semibold text-[#72172E]">
            <Heart className="h-3.5 w-3.5 fill-[#72172E] text-[#72172E]" />
            For Luv
          </span>
          <span aria-hidden="true" className="h-4 w-px bg-[#72172E]/25" />
          {NAV_ITEMS.map((item) => {
            const active = activeId === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => scrollToSection(item.id)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition-all ${
                  active
                    ? 'bg-[#72172E] text-[#FFF7F2] shadow-sm'
                    : 'text-[#3F0D1B]/85 hover:bg-[#F2D5D8]/50 hover:text-[#3F0D1B]'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>
      </header>

      <header className="fixed top-3 left-3 right-3 z-50 flex items-center justify-between md:hidden">
        <button
          type="button"
          onClick={() => scrollToSection('home')}
          className="flex items-center gap-1.5 rounded-full border border-[#72172E]/30 bg-[#FFF7F2]/92 px-3.5 py-2 font-serif text-sm font-semibold text-[#72172E] shadow-md backdrop-blur-md"
        >
          <Heart className="h-3.5 w-3.5 fill-[#72172E] text-[#72172E]" />
          For Luv
        </button>

        <button
          type="button"
          onClick={() => setMobileOpen((o) => !o)}
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileOpen}
          className="flex h-10 w-10 items-center justify-center rounded-full border border-[#72172E]/30 bg-[#FFF7F2]/92 text-[#3F0D1B] shadow-md backdrop-blur-md"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-x-3 top-16 z-50 rounded-3xl border border-[#72172E]/30 bg-[#FFF7F2]/96 p-3 shadow-2xl backdrop-blur-lg md:hidden"
          >
            <nav aria-label="Mobile navigation" className="grid grid-cols-2 gap-2">
              {NAV_ITEMS.map((item) => {
                const active = activeId === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => scrollToSection(item.id)}
                    className={`rounded-2xl px-4 py-3 text-left text-sm font-medium transition ${
                      active
                        ? 'bg-[#72172E] text-[#FFF7F2]'
                        : 'bg-[#F9EDE7] text-[#3F0D1B] hover:bg-[#F2D5D8]/50'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
