import { HOTMART_LINK } from "./HeroSection";

const FooterSection = () => {
  return (
    <footer className="hero-gradient py-10 border-t border-primary/20">
      <div className="container mx-auto px-4 text-center">
        <p className="font-display text-2xl font-bold gold-gradient-text mb-2">
          Código Divino
        </p>
        <p className="font-body text-dark-foreground/60 text-sm mb-6 max-w-md mx-auto">
          El método más completo para estudiar toda la Biblia con orden,
          claridad y profundidad espiritual.
        </p>

        <a
          href={HOTMART_LINK}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-cta btn-cta-pulse px-8 py-4 text-base inline-flex mb-8"
        >
          🔓 OBTENER ACCESO AHORA →
        </a>

        <div className="border-t border-primary/20 pt-6">
          <p className="font-body text-dark-foreground/40 text-xs">
            © 2026 Código Divino. Todos los derechos reservados.{" "}
            <span className="mx-2">·</span>
            Este sitio no está afiliado a ninguna iglesia ni denominación.
            <span className="mx-2">·</span>
            Los resultados pueden variar según el compromiso de cada estudiante.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default FooterSection;
