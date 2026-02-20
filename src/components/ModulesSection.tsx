import vol1 from "@/assets/vol1-pentateuco.avif";
import vol2 from "@/assets/vol2-historicos.avif";
import vol3 from "@/assets/vol3-poeticos.avif";
import vol4 from "@/assets/vol4-mayores.avif";
import vol5 from "@/assets/vol5-menores.avif";
import { HOTMART_LINK } from "./HeroSection";

const modules = [
  {
    img: vol1,
    volume: "artículo 1",
    title: "170 BOSQUEJOS DE JOSUE",
    desc: "Una guía espiritual para comprender las profundas enseñanzas del libro de Josué, con aplicaciones prácticas para la vida cristiana contemporánea.",
  },
  {
    img: vol2,
    volume: "artículo 2",
    title: "30 Días de Oración con Versículos del Pentateuco",
    desc: "Un viaje espiritual de 30 días para fortalecer tu vida de oración a través de las verdades eternas reveladas en los primeros cinco libros de la Biblia.",
  },
  {
    img: vol3,
    volume: "artículo 3",
    title: "ÉXODO EXPLICADO VERSÍCULO POR VERSÍCULO",
    desc: "Una guía devocional y espiritual que explora el segundo libro del Pentateuco, mostrando cómo Dios libera a su pueblo de la esclavitud hacia la libertad en su propósito divino.",
  },
  {
    img: vol4,
    volume: "artículo 4",
    title: "GÉNESIS EXPLICADO VERSÍCULO POR VERSÍCULO",
    desc: "Una guía devocional para comprender el primer libro de la Biblia con profundidad espiritual y aplicación práctica para cada versículo.",
  },
  {
    img: vol5,
    volume: "artículo 5",
    title: "LEVÍTICO EXPLICADO VERSÍCULO POR VERSÍCULO",
    desc: "Una guía devocional para comprender las enseñanzas espirituales del tercer libro de Moisés",
  },
];

const ModulesSection = () => {
  return (
    <section className="section-beige py-14 md:py-20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-10">
          <p className="font-body text-primary font-semibold tracking-widest uppercase text-sm mb-3">
            ✝ Lo que recibes
          </p>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">
            Recibirás una biblioteca espiritual completa, <span className="gold-gradient-text"> compuesta por estudios visuales</span> devocionales y explicaciones versículo por versículo de los principales libros de la Biblia:
          </h2>
          <div className="gold-divider mx-auto" />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {modules.map((mod) => (
            <div
              key={mod.title}
              className="card-beige overflow-hidden group hover:-translate-y-1 transition-transform duration-300"
            >
              <div className="bg-dark p-6 flex items-center justify-center">
                <img
                  src={mod.img}
                  alt={mod.title}
                  className="w-36 h-36 object-contain drop-shadow-xl group-hover:scale-105 transition-transform duration-300"
                  loading="lazy"
                />
              </div>
              <div className="p-5">
                <span className="badge-gratis mb-2 inline-block">
                  {mod.volume}
                </span>
                <h3 className="font-display text-lg font-bold text-foreground mt-1 mb-2">
                  {mod.title}
                </h3>
                <p className="font-body text-sm text-muted-foreground leading-relaxed">
                  {mod.desc}
                </p>
              </div>
            </div>
          ))}

          {/* CTA card */}
          <div className="card-beige overflow-hidden bg-dark section-dark flex flex-col items-center justify-center p-8 text-center">
            <div className="text-5xl mb-4">✝</div>
            <h3 className="font-display text-xl font-bold gold-gradient-text mb-3">
              ¡Todo por un precio increíble!
            </h3>
            <p className="font-body text-sm text-muted-foreground leading-relaxed">
              Accede a la colección completa, además de todos los bonus exclusivos..
            </p>
            <a
              href={HOTMART_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-cta btn-cta-pulse px-6 py-3 text-sm w-full"
            >
              OBTENER ACCESO →
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ModulesSection;
