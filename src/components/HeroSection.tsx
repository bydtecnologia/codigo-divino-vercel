import heroMockup from "@/assets/hero-mockup.avif";

const HOTMART_LINK = "https://pay.hotmart.com/L104512800K?checkoutMode=10";

const HeroSection = () => {
  return (
    <section className="hero-gradient relative overflow-hidden">
      {/* Parchment texture overlay */}
        <div className="absolute inset-0 opacity-5 pointer-events-none bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0nNjAnIGhlaWdodD0nNjAnIHZpZXdCb3g9JzAgMCA2MCA2MCcgeG1sbnM9J2h0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnJz48ZyBmaWxsPSdub25lJyBmaWxsLXJ1bGU9J2V2ZW5vZGQnPjxnIGZpbGw9JyNDNUEwNTknIGZpbGwtb3BhY2l0eT0nMSc+PHBhdGggZD0nTTM2IDM0di00aC0ydjRoLTR2MmgzdjRoMnYtNGg0di0yaC00em0wLTMwVjBoLTJ2NGgtNHYyaDR2NGgyVjZoNFY0aC00ek02IDM0di00SDR2NEgwdjJoNHY0aDJ2LTRoNHYtMkg2ek02IDRVMEG0djRIMHYyaDR2NGgyVjZoNFY0SDZ6Jy8+PC9nPjwvZz48L3N2Zz4=')]" />

      <div className="container mx-auto px-4 py-10 md:py-16 relative z-10">
        {/* Trust badge */}
        <div className="flex justify-center mb-6">
          <div className="flex items-center gap-2 px-4 py-2 rounded-full border border-primary/40 bg-primary/10">
            <span className="text-yellow-400 text-sm">⭐⭐⭐⭐⭐</span>
            <span className="text-sm font-body text-dark-foreground/80 font-medium">
              +4.000 cristianos ya transformaron su estudio bíblico
            </span>
          </div>
        </div>

        <div className="flex flex-col lg:flex-row items-center gap-8 lg:gap-12">
          {/* Text content */}
          <div className="flex-1 text-center lg:text-left">
            <p className="font-body text-primary font-semibold tracking-widest uppercase text-sm mb-3">
              ✝ Estudio Bíblico Completo
            </p>

            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-4">
              <span className="gold-gradient-text">Descubre el</span>
              <br />
              <span className="text-dark-foreground">Código</span>{" "}
              <span className="gold-gradient-text">Divino</span>
              <br />
              <span className="text-dark-foreground/90 text-3xl md:text-4xl font-semibold italic">
                oculto en cada página
              </span>
            </h1>

            <p className="font-body text-dark-foreground/75 text-lg leading-relaxed mb-6 max-w-xl mx-auto lg:mx-0">
              El método más completo para estudiar toda la Biblia con orden,
              profundidad y claridad — desde el Génesis hasta el Apocalipsis.
              <strong className="text-primary"> Colección Completa</strong> que
              transformarán tu fe para siempre.
            </p>

            {/* Social stars mobile visible */}
            <div className="flex items-center justify-center lg:justify-start gap-1 mb-6">
            {[1, 2, 3, 4, 5].map((i) => (
              <span key={i} className="text-yellow-400 text-xl" aria-hidden="true">
                ★
              </span>
            ))}
              <span className="font-body text-dark-foreground/60 text-sm ml-2">
                (4.9/5 — 4.234 reseñas)
              </span>
            </div>

            <a
              href={HOTMART_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-cta btn-cta-pulse text-lg md:text-xl px-8 py-4 w-full sm:w-auto"
            >
              🔓 OBTENER ACCESO INSTANTÁNEO →
            </a>

            <p className="font-body text-dark-foreground/50 text-xs mt-3">
              🔒 Compra 100% segura · Acceso inmediato · Garantía 7 días
            </p>
          </div>

          {/* Book mockup */}
          <div className="flex-shrink-0 w-full max-w-sm lg:max-w-md">
            <img
              src={heroMockup}
              alt="Código Divino — Colección completa 5 volúmenes"
              className="w-full animate-float book-shadow rounded-lg"
              loading="eager"
            />
          </div>
        </div>

        {/* Bottom urgency strip */}
        <div className="mt-10 text-center border-t border-primary/20 pt-6">
          <p className="font-body font-semibold text-primary tracking-wide animate-pulse">
            ⏰ Precio especial de lanzamiento — Oferta válida por tiempo limitado
          </p>
        </div>
      </div>
    </section>
  );
};

export { HOTMART_LINK };
export default HeroSection;
