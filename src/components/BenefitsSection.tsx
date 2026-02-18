const benefits = [
  {
    icon: "♾️",
    title: "Acceso Vitalicio",
    desc: "Una vez que compras, el material es tuyo para siempre. Accede en cualquier momento, desde cualquier dispositivo.",
  },
  {
    icon: "📚",
    title: "Estudio Ordenado y Progresivo",
    desc: "Sin saltar partes ni perderte. El método guía tu estudio de principio a fin con una estructura lógica y fluida.",
  },
  {
    icon: "💬",
    title: "Lenguaje Sencillo",
    desc: "Nada de términos teológicos complicados. Explicaciones directas y aplicables a tu vida diaria de fe.",
  },
  {
    icon: "📱",
    title: "100% Digital y Accesible",
    desc: "Lee desde tu celular, tablet o computadora. Disponible las 24 horas del día sin necesidad de internet constante.",
  },
  {
    icon: "✝️",
    title: "Perspectiva Cristocéntrica",
    desc: "Cada libro es analizado mostrando cómo toda la Escritura apunta y se cumple en Jesucristo.",
  },
  {
    icon: "⚡",
    title: "Acceso Inmediato",
    desc: "Recibe acceso completo en segundos después de tu pago. Sin esperar envíos ni instalaciones.",
  },
];

const BenefitsSection = () => {
  return (
    <section className="section-dark py-14 md:py-20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-10">
          <p className="font-body text-primary font-semibold tracking-widest uppercase text-sm mb-3">
            ✝ Por qué elegirnos
          </p>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-dark-foreground mb-4">
            Todo lo que <span className="gold-gradient-text">incluye</span>
          </h2>
          <div className="gold-divider mx-auto" />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 max-w-5xl mx-auto">
          {benefits.map((b) => (
            <div
              key={b.title}
              className="flex gap-4 p-5 rounded-xl border border-primary/20 bg-white/5 hover:bg-white/10 transition-colors duration-200"
            >
              <div className="text-2xl flex-shrink-0 mt-0.5">{b.icon}</div>
              <div>
                <h3 className="font-display text-base font-bold text-primary mb-1">
                  ✓ {b.title}
                </h3>
                <p className="font-body text-sm text-dark-foreground/65 leading-relaxed">
                  {b.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BenefitsSection;
