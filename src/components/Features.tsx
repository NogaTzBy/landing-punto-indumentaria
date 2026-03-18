'use client'

import { motion } from 'framer-motion';
import { Sparkles, Heart, Truck } from 'lucide-react';

const features = [
  {
    icon: Sparkles,
    title: 'Nueva colección',
    description: 'Nuevos ingresos todas las semanas para que siempre tengas algo fresco que ponerte.',
  },
  {
    icon: Heart,
    title: 'Atención personalizada',
    description: 'Te ayudamos a encontrar el look perfecto. Escribinos y te asesoramos.',
  },
  {
    icon: Truck,
    title: 'Envíos a todo el país',
    description: 'Comprás desde cualquier lugar de Argentina y te lo llevamos a tu puerta.',
  },
];

export default function Features() {
  return (
    <section className="py-24 border-t border-[#f5f0eb]/[0.06]">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid md:grid-cols-3 gap-px bg-[#f5f0eb]/[0.06]">
          {features.map((f, i) => {
            const Icon = f.icon;
            return (
              <motion.div
                key={f.title}
                className="bg-[#0a0a0a] p-10 lg:p-14"
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
              >
                <div className="w-10 h-10 border border-[#c4876a]/30 flex items-center justify-center mb-8">
                  <Icon className="w-4 h-4 text-[#c4876a]" />
                </div>
                <h3 className="font-[family-name:var(--font-playfair)] text-xl font-bold text-[#f5f0eb] mb-3">
                  {f.title}
                </h3>
                <p className="text-[#8a8480] text-sm leading-relaxed">
                  {f.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
