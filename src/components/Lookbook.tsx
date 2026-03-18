'use client'

import { motion } from 'framer-motion';
import { useRef } from 'react';

const items = [
  {
    label: 'Otoño — Invierno',
    tag: 'Nueva temporada',
    aspect: 'aspect-[3/4]',
    gradient: 'from-[#2a1810] via-[#1a110c] to-[#0f0a07]',
  },
  {
    label: 'Street Style',
    tag: 'Colección urbana',
    aspect: 'aspect-square',
    gradient: 'from-[#1a1520] via-[#12101a] to-[#0c0a12]',
  },
  {
    label: 'Colección esencial',
    tag: 'Básicos premium',
    aspect: 'aspect-[4/5]',
    gradient: 'from-[#1c1810] via-[#141210] to-[#0c0b08]',
  },
  {
    label: 'Editorial',
    tag: 'Lookbook 2025',
    aspect: 'aspect-[2/3]',
    gradient: 'from-[#1a1215] via-[#120e12] to-[#0a090c]',
  },
];

export default function Lookbook() {
  const ref = useRef<HTMLDivElement>(null);

  return (
    <section id="coleccion" className="py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Header */}
        <motion.div
          className="flex items-end justify-between mb-12"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.3em] text-[#c4876a] mb-3">Colección</p>
            <h2 className="font-[family-name:var(--font-playfair)] text-4xl sm:text-5xl font-bold text-[#f5f0eb] leading-[1.1]">
              Lookbook
            </h2>
          </div>
          <a
            href="https://instagram.com/punto.of"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden md:inline-flex text-xs font-semibold uppercase tracking-widest text-[#8a8480] hover:text-[#c4876a] transition-colors border-b border-[#8a8480]/30 hover:border-[#c4876a]/50 pb-0.5"
          >
            Ver más en Instagram →
          </a>
        </motion.div>

        {/* Horizontal scroll gallery */}
        <div ref={ref} className="flex gap-4 overflow-x-auto no-scrollbar pb-4 -mx-6 px-6 lg:-mx-12 lg:px-12">
          {items.map((item, i) => (
            <motion.div
              key={item.label}
              className={`shrink-0 relative group cursor-pointer ${item.aspect} w-[280px] sm:w-[320px] lg:w-[360px]`}
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
            >
              {/* Image placeholder — editorial gradient */}
              <div className={`absolute inset-0 bg-gradient-to-b ${item.gradient} rounded-none`} />

              {/* Grain texture */}
              <div className="absolute inset-0 opacity-20 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyMDAiIGhlaWdodD0iMjAwIj48ZmlsdGVyIGlkPSJuIj48ZmVUdXJidWxlbmNlIHR5cGU9ImZyYWN0YWxOb2lzZSIgYmFzZUZyZXF1ZW5jeT0iMC44NSIgc3RpdGNoVGlsZXM9InN0aXRjaCIvPjwvZmlsdGVyPjxyZWN0IHdpZHRoPSIyMDAiIGhlaWdodD0iMjAwIiBmaWx0ZXI9InVybCgjbikiLz48L3N2Zz4=')]" />

              {/* Hover overlay */}
              <div className="absolute inset-0 bg-[#c4876a]/0 group-hover:bg-[#c4876a]/10 transition-all duration-500" />

              {/* Cross / decorative element */}
              <div className="absolute top-6 right-6 w-4 h-px bg-[#f5f0eb]/30" />
              <div className="absolute top-6 right-6 translate-x-2 w-px h-4 bg-[#f5f0eb]/30" />

              {/* Labels */}
              <div className="absolute bottom-0 inset-x-0 p-6 bg-gradient-to-t from-black/70 to-transparent">
                <p className="text-[9px] font-semibold uppercase tracking-[0.25em] text-[#c4876a] mb-1">{item.tag}</p>
                <h3 className="font-[family-name:var(--font-playfair)] text-xl font-bold text-[#f5f0eb]">{item.label}</h3>
              </div>

              {/* Number */}
              <div className="absolute top-6 left-6 text-[10px] font-semibold text-[#f5f0eb]/30 tracking-widest">
                0{i + 1}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
