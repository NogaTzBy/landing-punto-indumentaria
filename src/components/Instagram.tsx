'use client'

import { motion } from 'framer-motion';
import { Instagram as Ig } from 'lucide-react';

const posts = [
  { gradient: 'from-[#2a1810] to-[#1a110c]', size: 'row-span-2' },
  { gradient: 'from-[#1a1520] to-[#12101a]', size: '' },
  { gradient: 'from-[#1c1810] to-[#141210]', size: '' },
  { gradient: 'from-[#180e14] to-[#100b10]', size: 'row-span-2' },
  { gradient: 'from-[#1a1215] to-[#120e12]', size: '' },
  { gradient: 'from-[#14180e] to-[#0f1208]', size: '' },
];

export default function Instagram() {
  return (
    <section id="instagram" className="py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <motion.div
          className="text-center mb-14"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p className="text-[10px] font-semibold uppercase tracking-[0.3em] text-[#c4876a] mb-3">Instagram</p>
          <h2 className="font-[family-name:var(--font-playfair)] text-4xl sm:text-5xl font-bold text-[#f5f0eb] mb-4">
            Seguinos
          </h2>
          <a
            href="https://instagram.com/punto.of"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-[#8a8480] hover:text-[#c4876a] transition-colors text-sm font-medium"
          >
            <Ig className="w-4 h-4" />
            @punto.of
          </a>
        </motion.div>

        {/* Asymmetric masonry grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 grid-rows-[auto] gap-3 auto-rows-[200px]">
          {posts.map((post, i) => (
            <motion.a
              key={i}
              href="https://instagram.com/punto.of"
              target="_blank"
              rel="noopener noreferrer"
              className={`group relative overflow-hidden bg-gradient-to-br ${post.gradient} ${post.size}`}
              initial={{ opacity: 0, scale: 0.96 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.07 }}
            >
              {/* Grain */}
              <div className="absolute inset-0 opacity-20 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyMDAiIGhlaWdodD0iMjAwIj48ZmlsdGVyIGlkPSJuIj48ZmVUdXJidWxlbmNlIHR5cGU9ImZyYWN0YWxOb2lzZSIgYmFzZUZyZXF1ZW5jeT0iMC44NSIgc3RpdGNoVGlsZXM9InN0aXRjaCIvPjwvZmlsdGVyPjxyZWN0IHdpZHRoPSIyMDAiIGhlaWdodD0iMjAwIiBmaWx0ZXI9InVybCgjbikiLz48L3N2Zz4=')]" />
              {/* Hover */}
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-all duration-400 flex items-center justify-center">
                <Ig className="w-6 h-6 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
            </motion.a>
          ))}
        </div>

        <motion.div
          className="text-center mt-10"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
        >
          <a
            href="https://instagram.com/punto.of"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 border border-[#f5f0eb]/20 text-[#f5f0eb] px-8 py-3.5 text-xs font-semibold uppercase tracking-widest hover:bg-[#f5f0eb]/5 transition-all duration-200"
          >
            <Ig className="w-4 h-4" />
            Ver perfil completo
          </a>
        </motion.div>
      </div>
    </section>
  );
}
