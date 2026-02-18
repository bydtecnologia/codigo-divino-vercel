const WhatIsSection = () => {
  return (
    <section className="section-white py-14 md:py-20">
      <div className="container mx-auto px-4 max-w-3xl text-center">
        <p className="font-body text-primary font-semibold tracking-widest uppercase text-sm mb-3">
          ✝ El Método
        </p>
        <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">
          ¿Qué es <span className="gold-gradient-text">Código Divino</span>?
        </h2>
        <div className="gold-divider mx-auto mb-8" />

        <div className="grid md:grid-cols-3 gap-6 text-left mb-10">
          {[
            {
              icon: "📖",
              title: "Orden Bíblico",
              desc: "Recorre la Biblia completa de forma estructurada, sin perderte ni saltarte ningún libro importante.",
            },
            {
              icon: "💡",
              title: "Lenguaje Sencillo",
              desc: "Explicaciones claras y profundas, accesibles para creyentes de todos los niveles y edades.",
            },
            {
              icon: "🕊️",
              title: "Revelación Progresiva",
              desc: "Descubre cómo cada libro de la Biblia apunta a Jesucristo a través de patrones, símbolos y profecías.",
            },
          ].map((item) => (
            <div key={item.title} className="card-beige p-6">
              <div className="text-3xl mb-3">{item.icon}</div>
              <h3 className="font-display text-lg font-bold text-foreground mb-2">
                {item.title}
              </h3>
              <p className="font-body text-sm text-muted-foreground leading-relaxed">
                {item.desc}
              </p>
            </div>
          ))}
        </div>

        <p className="font-body text-base text-foreground/80 leading-relaxed">
          <strong className="font-display text-primary">Código Divino</strong> es
          una colección de{" "}
          <strong>5 guías de estudio bíblico digitales</strong> diseñadas para
          llevarte de la mano a través de toda la Escritura. Cada volumen cubre
          una sección del Antiguo Testamento con contexto histórico, aplicación
          práctica y revelación profética — todo en lenguaje claro y moderno.
        </p>
      </div>
    </section>
  );
};

export default WhatIsSection;
