'use client'

import { useEffect, useState } from 'react';
import { Instagram } from 'lucide-react';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', fn);
    return () => window.removeEventListener('scroll', fn);
  }, []);

  return (
    <nav className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
      scrolled ? 'bg-[#0a0a0a]/95 backdrop-blur-md border-b border-white/[0.06]' : ''
    }`}>
      <div className="max-w-7xl mx-auto px-6 lg:px-12 h-16 flex items-center justify-between">
        <a href="#" className="font-[family-name:var(--font-playfair)] text-xl font-bold tracking-wide text-[#f5f0eb]">
          PUNTO
        </a>
        <div className="hidden md:flex items-center gap-8 text-sm font-medium tracking-widest uppercase text-[#8a8480]">
          <a href="#coleccion" className="hover:text-[#f5f0eb] transition-colors">Colección</a>
          <a href="#instagram" className="hover:text-[#f5f0eb] transition-colors">Instagram</a>
          <a href="#contacto" className="hover:text-[#f5f0eb] transition-colors">Contacto</a>
        </div>
        <a
          href="https://instagram.com/punto.of"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 text-[#c4876a] hover:text-[#d4977a] transition-colors"
        >
          <Instagram className="w-4 h-4" />
          <span className="text-xs font-semibold tracking-widest uppercase hidden sm:block">@punto.of</span>
        </a>
      </div>
    </nav>
  );
}
