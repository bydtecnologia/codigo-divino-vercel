import { useState } from "react";

const faqs = [
  {
    q: "¿Necesito conocimientos previos de la Biblia para usar Código Divino?",
    a: "No, para nada. El método fue diseñado para funcionar tanto con principiantes absolutos como con creyentes que llevan años estudiando. El lenguaje es claro y accesible para todos.",
  },
  {
    q: "¿Cómo recibo el material después de la compra?",
    a: "Inmediatamente después de confirmar tu pago, recibirás un email con el enlace de acceso. El proceso es 100% automático y no depende de horarios ni aprobaciones manuales.",
  },
  {
    q: "¿En qué formato está el material?",
    a: "La colección completa y los extras están disponibles en formato PDF de alta calidad. Puedes leerlos en tu móvil, tableta u ordenador, o imprimirlos si lo prefieres.",
  },
  {
    q: "¿El acceso realmente es vitalicio?",
    a: "Sí, absolutamente. Una vez que compras, el material es tuyo para siempre. Puedes volver a acceder y releer cada vez que quieras, sin restricciones.",
  },
  {
    q: "¿Tienen garantía de devolución?",
    a: "Sí. Ofrecemos una garantía de 7 días sin preguntas. Si por cualquier motivo no estás satisfecho, solicita tu reembolso completo dentro de los primeros 7 días después de la compra.",
  },
  {
    q: "¿Puedo pagar en cuotas o con PayPal?",
    a: "Aceptamos tarjetas de crédito, débito, PayPal y otros métodos de pago locales según tu país. La plataforma de pago (Hotmart) maneja todas las divisas de forma segura.",
  },
];

const FAQSection = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section className="section-white py-14 md:py-20">
      <div className="container mx-auto px-4 max-w-3xl">
        <div className="text-center mb-10">
          <p className="font-body text-primary font-semibold tracking-widest uppercase text-sm mb-3">
            ✝ Preguntas Frecuentes
          </p>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">
            Resolvemos tus{" "}
            <span className="gold-gradient-text">dudas</span>
          </h2>
          <div className="gold-divider mx-auto" />
        </div>

        <div className="space-y-3">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="card-beige overflow-hidden"
            >
              <button
                className="w-full text-left px-5 py-4 flex items-start justify-between gap-4 focus:outline-none"
                onClick={() =>
                  setOpenIndex(openIndex === index ? null : index)
                }
              >
                <span className="font-display font-semibold text-foreground text-sm leading-snug">
                  {faq.q}
                </span>
                <span
                  className="text-primary font-bold text-xl flex-shrink-0 mt-0.5 transition-transform duration-200"
                  style={{
                    transform:
                      openIndex === index ? "rotate(45deg)" : "rotate(0deg)",
                  }}
                >
                  +
                </span>
              </button>

              {openIndex === index && (
                <div className="px-5 pb-5">
                  <div className="h-px bg-border mb-4" />
                  <p className="font-body text-sm text-muted-foreground leading-relaxed">
                    {faq.a}
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQSection;
