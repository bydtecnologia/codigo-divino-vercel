const SocialProofSection = () => {
  const testimonials = [
    {
      name: "María G.",
      location: "México",
      text: "Nunca entendí la Biblia tan bien como ahora. El Código Divino cambió mi forma de leer la Escritura para siempre. ¡Increíble!",
      avatar: "M",
    },
    {
      name: "Carlos R.",
      location: "Colombia",
      text: "Llevaba años queriendo estudiar la Biblia completa pero no sabía por dónde empezar. Este método es perfecto. Claro, ordenado y profundo.",
      avatar: "C",
    },
    {
      name: "Ana L.",
      location: "España",
      text: "Los bonos son un regalo. La Guía de Oración Diaria ya es parte de mi rutina matutina. Totalmente recomendado para toda la familia.",
      avatar: "A",
    },
  ];

  return (
    <section className="section-beige py-14 md:py-20">
      {/* Big social proof banner */}
      <div className="hero-gradient py-8 mb-12">
        <div className="container mx-auto px-4 text-center">
          <p className="font-display text-2xl md:text-3xl font-bold text-dark-foreground">
            🙌{" "}
            <span className="gold-gradient-text">Más de 4.000 cristianos</span>
          </p>
          <p className="font-body text-dark-foreground/80 text-lg mt-1">
            ya están transformando su estudio bíblico con Código Divino
          </p>
          <div className="flex justify-center mt-3 gap-1">
            {[1, 2, 3, 4, 5].map((i) => (
              <span key={i} className="text-yellow-400 text-2xl">
                ★
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4">
        <div className="text-center mb-10">
          <p className="font-body text-primary font-semibold tracking-widest uppercase text-sm mb-3">
            ✝ Testimonios Reales
          </p>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">
            Lo que dicen nuestros{" "}
            <span className="gold-gradient-text">estudiantes</span>
          </h2>
          <div className="gold-divider mx-auto" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {testimonials.map((t) => (
            <div key={t.name} className="card-beige p-6">
              <div className="flex items-center gap-1 mb-3">
                {[1, 2, 3, 4, 5].map((i) => (
                  <span key={i} className="text-yellow-400 text-sm">
                    ★
                  </span>
                ))}
              </div>
              <p className="font-body text-sm text-foreground/80 leading-relaxed italic mb-4">
                "{t.text}"
              </p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full flex items-center justify-center bg-primary text-primary-foreground font-bold font-display text-lg flex-shrink-0">
                  {t.avatar}
                </div>
                <div>
                  <p className="font-body font-semibold text-sm text-foreground">
                    {t.name}
                  </p>
                  <p className="font-body text-xs text-muted-foreground">
                    {t.location}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SocialProofSection;
