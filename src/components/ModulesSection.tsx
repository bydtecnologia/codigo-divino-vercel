import vol1 from "@/assets/vol1-pentateuco.png";
import vol2 from "@/assets/vol2-historicos.png";
import vol3 from "@/assets/vol3-poeticos.png";
import vol4 from "@/assets/vol4-mayores.png";
import vol5 from "@/assets/vol5-menores.png";
import { HOTMART_LINK } from "./HeroSection";

const modules = [
  {
    img: vol1,
    volume: "Volumen 1",
    title: "El Pentateuco",
    desc: "Génesis, Éxodo, Levítico, Números y Deuteronomio. Los fundamentos de la fe y el pacto de Dios con la humanidad.",
  },
  {
    img: vol2,
    volume: "Volumen 2",
    title: "Libros Históricos",
    desc: "Josué, Jueces, Rut, Samuel, Reyes y Crónicas. El relato épico del pueblo de Dios en la tierra prometida.",
  },
  {
    img: vol3,
    volume: "Volumen 3",
    title: "Libros Poéticos",
    desc: "Job, Salmos, Proverbios, Eclesiastés y Cantar de los Cantares. La sabiduría y la adoración en toda su belleza.",
  },
  {
    img: vol4,
    volume: "Volumen 4",
    title: "Profetas Mayores",
    desc: "Isaías, Jeremías, Lamentaciones, Ezequiel y Daniel. Las grandes visiones y el mensaje del Mesías.",
  },
  {
    img: vol5,
    volume: "Volumen 5",
    title: "Profetas Menores",
    desc: "Oseas, Joel, Amós, Abdías y los 8 profetas restantes. Mensajes poderosos para los tiempos actuales.",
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
            Los <span className="gold-gradient-text">5 Volúmenes</span> Completos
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
            <p className="font-body text-dark-foreground/70 text-sm mb-6 leading-relaxed">
              Accede a los 5 volúmenes completos más todos los bonos exclusivos.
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
