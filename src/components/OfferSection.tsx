import heroMockup from "@/assets/hero-mockup.avif";
import { HOTMART_LINK } from "./HeroSection";

const OfferSection = () => {
  return (
    <section className="section-dark py-14 md:py-20" id="oferta">
      <div className="container mx-auto px-4">
        <div className="text-center mb-10">
          <p className="font-body text-primary font-semibold tracking-widest uppercase text-sm mb-3">
            ✝ Oferta Irresistible
          </p>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-dark-foreground mb-4">
            Hoy tienes la oportunidad de{" "}
            <span className="gold-gradient-text">cambiar tu fe</span>
          </h2>
          <div className="gold-divider mx-auto" />
        </div>

        <div className="max-w-2xl mx-auto">
          <div className="rounded-2xl overflow-hidden border border-primary/30">
            {/* Header */}
            <div className="hero-gradient px-6 py-5 text-center">
              <p className="font-body text-primary text-sm font-semibold tracking-widest uppercase mb-1">
                PRECIO ESPECIAL DE LANZAMIENTO
              </p>
              <h3 className="font-display text-2xl font-bold text-dark-foreground">
                Código Divino — Colección Completa
              </h3>
            </div>

            {/* Content */}
            <div className="bg-card p-6 md:p-8">
              <div className="flex flex-col md:flex-row items-center gap-6 mb-6">
                <img
                  src={heroMockup}
                  alt="Código Divino"
                  className="w-40 md:w-48 book-shadow rounded-lg flex-shrink-0"
                  loading="lazy"
                />
                <div>
                  <p className="font-body text-sm text-muted-foreground mb-3">
                    Todo lo que recibes hoy:
                  </p>
                  {[
                    "✓ artículo. 1 — 170 Bosquejos de Josue",
                    "✓ artículo. 2 — 30 Días de Oración con Versículos del Pentateuco",
                    "✓ artículo. 3 — Éxodo explicado versículo por versículo",
                    "✓ artículo. 4 — Génesis explicado versículo por versículo",
                    "✓ artículo. 5 — Levítico explicado versículo por versículo",
                    "✓ Bono: Historias Bíblicas para toda la familia",
                    "✓ Bono: Los 10 Mandamientos: Historia y Aplicación Espiritual",
                    "✓ Bono: Devocionales de Poder: 30 días para profundizar tu fe",
                    "✓ Bono: Los Milagros de Jesús",
                    "✓ Bono: Manual de Interpretación Bíblica para Principiantes",
                    "✓ Acceso Vitalicio Inmediato",
                  ].map((item) => (
                    <p
                      key={item}
                      className="font-body text-sm text-foreground/80 py-0.5"
                    >
                      <span className="text-cta-DEFAULT font-semibold">
                        {item}
                      </span>
                    </p>
                  ))}
                </div>
              </div>

              {/* Price box */}
              <div className="rounded-xl border-2 border-primary/40 bg-primary/5 p-6 text-center mb-5">
                <p className="font-body text-muted-foreground text-sm mb-1">
                  Valor total del paquete
                </p>
                <p className="font-display text-2xl price-anchor font-bold mb-2">
                  De: $19,00
                </p>
                <p className="font-body text-muted-foreground text-sm mb-1">
                  Por solo hoy:
                </p>
                <p className="font-display text-5xl font-bold gold-gradient-text leading-none mb-1">
                  $7,70
                </p>
                <p className="font-body text-xs text-muted-foreground">
                  Pago único · Sin mensualidades
                </p>
              </div>

              <a
                href={HOTMART_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-cta btn-cta-pulse text-lg md:text-xl px-8 py-5 w-full block text-center"
              >
                🔓 OBTENER ACCESO INSTANTÁNEO →
              </a>

              <div className="mt-4 flex flex-wrap items-center justify-center gap-4 text-xs text-muted-foreground">
                <span>🔒 Pago Seguro SSL</span>
                <span>⚡ Acceso Inmediato</span>
                <span>✅ Garantía 7 días</span>
                <span>📱 Todos los dispositivos</span>
              </div>

              <p className="text-center font-body text-xs text-muted-foreground mt-4 italic">
                ⏰ Oferta válida por tiempo limitado — El precio puede cambiar sin previo aviso
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default OfferSection;
