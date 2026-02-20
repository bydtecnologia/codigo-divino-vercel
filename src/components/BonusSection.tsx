import bonusOracion from "@/assets/bonus-oracion.avif";
import bonusMapa from "@/assets/bonus-mapa.avif";
import bonusDevocional from "@/assets/bonus-devocional.avif";
import bonusMilagros from "@/assets/bonus-milagros.avif";
import bonusManual from "@/assets/bonus-manual.avif";
import { HOTMART_LINK } from "./HeroSection";

const bonuses = [
  {
    img: bonusOracion,
    title: "Historias Bíblicas para toda la familia",
    desc: "Este recurso educativo ofrece una colección de historias bíblicas impactantes, narradas de forma clara y edificante, perfectas para compartir en familia. Cada relato incluye enseñanzas espirituales y aplicaciones prácticas que nutren la fe y fortalecen los valores cristianos en el hogar.",
    value: "$9,90",
  },
  {
    img: bonusMapa,
    title: "Los 10 Mandamientos: Historia y Aplicación Espiritual",
    desc: "Una guía espiritual para comprender y aplicar los preceptos divinos en nuestra vida cotidiana.",
    value: "$9,90",
  },
  {
    img: bonusDevocional,
    title: "Devocionales de Poder: 30 días para profundizar tu fe",
    desc: "Un viaje de 30 días para transformar tu vida espiritual y fortalecer tu conexión con Dios a través de la reflexión, la oración y la aplicación diaria de Su Palabra.",
    value: "$9,90",
  },
  {
    img: bonusMilagros,
    title: "Los Milagros de Jesús",
    desc: "Este recorrido por los milagros del Señor nos invita a contemplar el poder divino manifestado a través de Cristo, renovando nuestra fe y esperanza en el Dios que sigue obrando maravillas en nuestras vidas.",
    value: "$9,90",
  },
  {
    img: bonusManual,
    title: "Manual de Interpretación Bíblica para Principiantes",
    desc: "Una guía clara y accesible para interpretar correctamente las Escrituras con fundamentos espirituales sólidos.",
    value: "$9,90",
  },
];

const BonusSection = () => {
  return (
    <section className="section-white py-14 md:py-20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-10">
          <p className="font-body text-primary font-semibold tracking-widest uppercase text-sm mb-3">
            ✝ Bonos Exclusivos
          </p>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-2">
            Bonos <span className="gold-gradient-text">100% Gratuitos</span>
          </h2>
          <p className="font-body text-muted-foreground text-base mb-4">
            Al comprar hoy recibes estos bonos sin costo adicional
          </p>
          <div className="gold-divider mx-auto" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-3xl mx-auto mb-10">
          {bonuses.map((bonus) => (
            <div
              key={bonus.title}
              className="card-beige overflow-hidden relative"
            >
              {/* GRATIS badge */}
              <div className="absolute top-3 right-3 z-10">
                <span className="badge-gratis text-xs px-3 py-1.5">GRATIS</span>
              </div>

              <div className="bg-gradient-to-br from-dark to-foreground/10 p-8 flex items-center justify-center min-h-40">
                <img
                  src={bonus.img}
                  alt={bonus.title}
                  className="w-32 h-32 object-contain drop-shadow-xl"
                  loading="lazy"
                />
              </div>

              <div className="p-5">
                <div className="flex items-start justify-between gap-2 mb-2">
                  <h3 className="font-display text-lg font-bold text-foreground">
                    {bonus.title}
                  </h3>
                  <div className="text-right flex-shrink-0">
                    <p className="font-body text-xs text-muted-foreground price-anchor">
                      Valor {bonus.value}
                    </p>
                    <p className="font-body text-sm font-bold text-cta">GRATIS</p>
                  </div>
                </div>
                <p className="font-body text-sm text-muted-foreground leading-relaxed">
                  {bonus.desc}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Urgency box */}
        <div className="max-w-2xl mx-auto rounded-2xl border-2 border-primary/30 bg-primary/5 p-6 text-center">
          <p className="font-body font-semibold text-foreground text-base mb-1">
            ⚠️ Los bonos son exclusivos para esta oferta
          </p>
          <p className="font-body text-sm text-muted-foreground mb-4">
            Cuando el precio cambie, los bonos podrían desaparecer. No dejes
            pasar esta oportunidad.
          </p>
          <a
            href={HOTMART_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-cta btn-cta-pulse px-8 py-3 text-base inline-flex"
          >
            🎁 RECLAMAR MIS BONOS GRATIS →
          </a>
        </div>
      </div>
    </section>
  );
};

export default BonusSection;
