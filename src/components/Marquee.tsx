export default function Marquee() {
  const items = [
    'Nueva colección',
    'Envíos a todo el país',
    'Atención personalizada',
    'Nuevos ingresos semanales',
    'Villa Carlos Paz',
    'Seguinos @punto.of',
  ];
  const doubled = [...items, ...items];

  return (
    <div className="border-y border-[#f5f0eb]/[0.06] bg-[#0f0f0f] py-4 overflow-hidden">
      <div className="flex animate-marquee whitespace-nowrap gap-0">
        {doubled.map((item, i) => (
          <span key={i} className="flex items-center gap-6 px-6">
            <span className="text-[10px] font-semibold uppercase tracking-[0.3em] text-[#8a8480]">
              {item}
            </span>
            <span className="w-1 h-1 rounded-full bg-[#c4876a] shrink-0" />
          </span>
        ))}
      </div>
    </div>
  );
}
