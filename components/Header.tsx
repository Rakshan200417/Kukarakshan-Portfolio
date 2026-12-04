'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Download, MessageCircle, Menu, X } from 'lucide-react';

const NAV_ITEMS = [
  { id: 'services', label: 'SERVICES' },
  { id: 'projects', label: 'PROJECTS' },
  { id: 'about', label: 'ABOUT' },
  { id: 'experience', label: 'EXPERIENCE' },
  { id: 'certificates', label: 'CERTIFICATES' },
  { id: 'interactive-3d', label: '3D LAB' },
  { id: 'contact', label: 'CONTACT' },
];

export default function Header() {
  const [activeSection, setActiveSection] = useState<string>('');
  const [scrollProgress, setScrollProgress] = useState<number>(0);
  const [scrolled, setScrolled] = useState<boolean>(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);

  useEffect(() => {
    let rafId = 0;

    const updateScrollState = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0;

      setScrollProgress(progress);
      setScrolled(scrollTop > 20);

      // Highlight bottom section when near page end
      if (docHeight > 0 && scrollTop >= docHeight - 60) {
        setActiveSection('contact');
        return;
      }

      // Clear active highlight when at top hero section
      if (scrollTop < 200) {
        setActiveSection('');
        return;
      }

      const offset = 150;
      let current = '';
      for (const item of NAV_ITEMS) {
        const el = document.getElementById(item.id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= offset) {
          current = item.id;
        }
      }
      setActiveSection(current);
    };

    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(updateScrollState);
    };

    updateScrollState();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 w-full border-b px-4 sm:px-8 md:px-12 py-3.5 text-xs uppercase tracking-widest z-50 transition-all duration-300 ${
        scrolled
          ? 'border-mono-700/90 bg-[#060608]/95 backdrop-blur-lg shadow-[0_6px_35px_rgba(0,0,0,0.95)]'
          : 'border-mono-800/80 bg-[#060608]/85 backdrop-blur-md shadow-[0_4px_25px_rgba(0,0,0,0.8)]'
      }`}
    >
      <div className="flex items-center justify-between gap-3">
        {/* Brand */}
        <div className="flex items-center gap-3">
          <Link href="#" onClick={() => setMobileMenuOpen(false)} className="flex items-center gap-3.5 group">
            <div className="w-11 h-11 p-1 rounded-xl bg-black border-2 border-white flex items-center justify-center shadow-[0_0_20px_rgba(255,255,255,0.7)]">
              <Image
                src="/logo.png"
                alt="Rakshan Logo"
                width={38}
                height={38}
                className="object-contain filter brightness-125 contrast-125 drop-shadow-[0_0_12px_rgba(56,189,248,0.9)] transition-all duration-300"
              />
            </div>
            <span className="font-display font-black text-lg tracking-wider text-white hidden sm:inline drop-shadow-[0_0_16px_rgba(255,255,255,0.9)] cursor-pointer">
              KUKARAKSHAN
            </span>
          </Link>
        </div>

        {/* Desktop Scroll-Spy Nav */}
        <nav className="hidden lg:flex items-center space-x-1.5 text-xs font-display font-extrabold tracking-widest" aria-label="Primary Navigation">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`relative px-3 py-1.5 rounded-sm transition-all duration-200 ${
                  isActive
                    ? 'text-white bg-white/10 drop-shadow-[0_0_10px_rgba(255,255,255,0.85)]'
                    : 'text-mono-300 hover:text-white hover:bg-white/5'
                }`}
              >
                {item.label}
                <span
                  className={`absolute left-3 right-3 -bottom-0.5 h-[2px] bg-white rounded-full transition-all duration-300 ${
                    isActive ? 'opacity-100 scale-x-100 shadow-[0_0_8px_rgba(255,255,255,0.9)]' : 'opacity-0 scale-x-0'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        {/* Actions + Mobile Toggle */}
        <div className="flex items-center gap-2.5 sm:gap-3">
          <a
            href="/Kukarakshan_CV.pdf"
            download="Kukarakshan_CV.pdf"
            className="inline-flex items-center gap-1.5 px-3 sm:px-3.5 py-2 border-2 border-white bg-mono-900 text-white font-black hover:bg-white hover:text-black hover:shadow-[0_0_25px_rgba(255,255,255,1)] text-xs font-display rounded-sm shadow-md transition-all"
          >
            <Download className="w-4 h-4" />
            <span className="hidden sm:inline">CV (PDF)</span>
            <span className="sm:hidden">CV</span>
          </a>
          <a
            href="https://wa.me/94756027337?text=Hello%20Kukarakshan!"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 bg-white text-black border-2 border-white text-xs font-display font-black rounded-sm shadow-[0_0_20px_rgba(255,255,255,0.7)] hover:bg-neutral-100 transition-all"
          >
            <MessageCircle className="w-4 h-4 text-black" />
            <span className="text-black font-extrabold">WHATSAPP</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 border border-mono-700 bg-mono-900 text-white hover:border-white hover:bg-white hover:text-black rounded-sm transition-all"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      <div
        className={`lg:hidden overflow-hidden transition-all duration-300 ease-out ${
          mobileMenuOpen ? 'max-h-[460px] opacity-100 pt-4 pb-2' : 'max-h-0 opacity-0 pointer-events-none'
        }`}
      >
        <div className="border-t border-mono-800 pt-3 flex flex-col gap-1">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={() => setMobileMenuOpen(false)}
                className={`flex items-center justify-between px-3 py-2.5 rounded-sm font-display font-bold text-xs tracking-widest transition-all ${
                  isActive
                    ? 'bg-white text-black shadow-[0_0_15px_rgba(255,255,255,0.35)]'
                    : 'text-mono-200 hover:bg-mono-850 hover:text-white'
                }`}
              >
                <span>{item.label}</span>
                {isActive && <span className="w-1.5 h-1.5 rounded-full bg-black" />}
              </a>
            );
          })}

          <div className="sm:hidden pt-2 mt-2 border-t border-mono-800 flex gap-2">
            <a
              href="https://wa.me/94756027337?text=Hello%20Kukarakshan!"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileMenuOpen(false)}
              className="flex-1 inline-flex items-center justify-center gap-1.5 py-2.5 bg-white text-black border border-white text-xs font-display font-black rounded-sm"
            >
              <MessageCircle className="w-4 h-4 text-black" />
              <span>WHATSAPP</span>
            </a>
          </div>
        </div>
      </div>

      {/* Top Reading Progress Bar */}
      <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-mono-850/80 overflow-hidden pointer-events-none">
        <div
          className="h-full bg-gradient-to-r from-mono-400 via-white to-white shadow-[0_0_10px_rgba(255,255,255,0.9)] transition-[width] duration-75 ease-out"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>
    </header>
  );
}
