'use client'

import { motion } from 'framer-motion';
import { MapPin, Phone, Clock, MessageCircle } from 'lucide-react';

export default function Contact() {
  return (
    <section id="contacto" className="py-24 lg:py-32 border-t border-[#f5f0eb]/[0.06]">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <p className="text-[10px] font-semibold uppercase tracking-[0.3em] text-[#c4876a] mb-4">Contacto</p>
            <h2 className="font-[family-name:var(--font-playfair)] text-4xl sm:text-5xl font-bold text-[#f5f0eb] leading-[1.1] mb-6">
              Visitanos o
              <br />
              <span className="italic text-[#c4876a]">escribinos.</span>
            </h2>
            <p className="text-[#8a8480] text-base leading-relaxed mb-10 max-w-md">
              Estamos en el corazón de Villa Carlos Paz. Pasá por el local o mandanos un mensaje por WhatsApp.
            </p>

            {/* WhatsApp CTA */}
            <a
              href="https://wa.me/5493541276266?text=Hola!%20Me%20gustaría%20saber%20más%20sobre%20la%20colección"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-3 bg-[#25D366] text-white px-8 py-4 text-sm font-semibold uppercase tracking-widest hover:bg-[#20bf5a] active:scale-[0.98] transition-all duration-200"
            >
              <MessageCircle className="w-4 h-4" />
              Escribinos por WhatsApp
            </a>
          </motion.div>

          {/* Right — info cards */}
          <motion.div
            className="flex flex-col gap-4"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            {[
              {
                icon: MapPin,
                title: 'Dirección',
                content: 'Bv. Sarmiento 59, local 24\nVilla Carlos Paz, Córdoba',
              },
              {
                icon: Phone,
                title: 'Teléfono',
                content: '03541 27-6266',
              },
              {
                icon: Clock,
                title: 'Horarios',
                content: 'Lunes a Sábados: 10:00 – 20:00\nDomingos: 15:00 – 20:00',
              },
            ].map((item, i) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.title}
                  className="flex items-start gap-5 bg-[#0f0f0f] border border-[#f5f0eb]/[0.06] p-6 hover:border-[#c4876a]/30 transition-colors duration-300"
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: 0.2 + i * 0.1 }}
                >
                  <div className="w-9 h-9 border border-[#c4876a]/30 flex items-center justify-center shrink-0 mt-0.5">
                    <Icon className="w-4 h-4 text-[#c4876a]" />
                  </div>
                  <div>
                    <p className="text-[9px] font-semibold uppercase tracking-[0.25em] text-[#8a8480] mb-1">{item.title}</p>
                    <p className="text-[#f5f0eb] text-sm leading-relaxed whitespace-pre-line">{item.content}</p>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
