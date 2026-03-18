import { Instagram } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="border-t border-[#f5f0eb]/[0.06] py-10">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 flex flex-col sm:flex-row items-center justify-between gap-4">
        <span className="font-[family-name:var(--font-playfair)] text-lg font-bold tracking-wide text-[#f5f0eb]">
          PUNTO
        </span>
        <p className="text-[#8a8480] text-xs tracking-wide">
          © 2025 Punto Indumentaria · Villa Carlos Paz, Córdoba
        </p>
        <a
          href="https://instagram.com/punto.of"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 text-[#8a8480] hover:text-[#c4876a] transition-colors text-xs"
        >
          <Instagram className="w-4 h-4" />
          @punto.of
        </a>
      </div>
    </footer>
  );
}
