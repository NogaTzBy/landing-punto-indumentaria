'use client'

import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-end pb-24 overflow-hidden bg-[#0a0a0a]">
      {/* Background — editorial fashion gradient */}
      <div className="absolute inset-0">
        {/* Warm gradient panels simulating fashion photography */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#1a0e0a] via-[#0a0a0a] to-[#0d0d12]" />
        <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-[#1c100a]/60 to-transparent" />
        {/* Decorative geometric accents */}
        <div className="absolute top-1/4 right-1/4 w-px h-64 bg-[#c4876a]/20" />
        <div className="absolute top-1/4 right-1/4 translate-x-8 w-px h-40 bg-[#c4876a]/10" />
        <div className="absolute bottom-1/3 left-1/2 w-32 h-px bg-[#c4876a]/15" />
        {/* Noise texture overlay */}
        <div className="absolute inset-0 opacity-[0.03] bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIzMDAiIGhlaWdodD0iMzAwIj48ZmlsdGVyIGlkPSJuIj48ZmVUdXJidWxlbmNlIHR5cGU9ImZyYWN0YWxOb2lzZSIgYmFzZUZyZXF1ZW5jeT0iMC43NSIgc3RpdGNoVGlsZXM9InN0aXRjaCIvPjwvZmlsdGVyPjxyZWN0IHdpZHRoPSIzMDAiIGhlaWdodD0iMzAwIiBmaWx0ZXI9InVybCgjbikiIG9wYWNpdHk9IjEiLz48L3N2Zz4=')]" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12 w-full">
        <div className="max-w-3xl">
          {/* Tag */}
          <motion.p
            className="text-xs font-semibold uppercase tracking-[0.3em] text-[#c4876a] mb-8"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            Villa Carlos Paz, Córdoba
          </motion.p>

          {/* Headline */}
          <motion.h1
            className="font-[family-name:var(--font-playfair)] text-[clamp(3rem,9vw,8rem)] font-black leading-[0.9] tracking-tight text-[#f5f0eb] mb-8"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease: [0.25, 0.1, 0.25, 1] }}
          >
            Tu estilo,
            <br />
            <span className="text-[#c4876a] italic">tu identidad.</span>
          </motion.h1>

          {/* Sub */}
          <motion.p
            className="text-[#8a8480] text-lg leading-relaxed max-w-md mb-12 font-light"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
          >
            Indumentaria seleccionada para mujeres que saben lo que quieren. Nuevos ingresos todas las semanas.
          </motion.p>

          {/* CTAs */}
          <motion.div
            className="flex flex-col sm:flex-row gap-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.65 }}
          >
            <a
              href="#coleccion"
              className="group inline-flex items-center gap-3 bg-[#c4876a] text-white px-8 py-4 text-sm font-semibold uppercase tracking-widest hover:bg-[#d4977a] active:scale-[0.98] transition-all duration-200"
            >
              Ver colección
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </a>
            <a
              href="https://wa.me/5493541276266"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 border border-[#f5f0eb]/20 text-[#f5f0eb] px-8 py-4 text-sm font-semibold uppercase tracking-widest hover:bg-[#f5f0eb]/5 transition-all duration-200"
            >
              Escribinos
            </a>
          </motion.div>
        </div>

        {/* Floating rating badge */}
        <motion.div
          className="absolute right-6 lg:right-12 bottom-0 flex items-center gap-3 bg-[#141414] border border-white/[0.06] px-5 py-3 mb-8"
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.9 }}
        >
          <div className="flex gap-0.5">
            {[...Array(5)].map((_, i) => (
              <span key={i} className="text-[#c4876a] text-sm">★</span>
            ))}
          </div>
          <div>
            <div className="text-[#f5f0eb] text-xs font-semibold">5.0 · 8 reseñas</div>
            <div className="text-[#8a8480] text-[10px]">Google Maps</div>
          </div>
        </motion.div>
      </div>

      {/* Bottom fade */}
      <div className="absolute bottom-0 inset-x-0 h-32 bg-gradient-to-t from-[#0a0a0a] to-transparent" />
    </section>
  );
}
