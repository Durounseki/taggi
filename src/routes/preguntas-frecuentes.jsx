import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { FaChevronDown } from "react-icons/fa";
import styles from "../styles/preguntas-frecuentes.module.css";

export const Route = createFileRoute("/preguntas-frecuentes")({
  component: RouteComponent,
});

function RouteComponent() {
  const [activeIndex, setActiveIndex] = useState(null);

  const toggleItem = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  const faqs = [
    {
      question: "¿Taggi es un rastreador GPS?",
      answer:
        "No. Taggi funciona con tecnología de código QR pasiva. No requiere baterías ni recargas. La ubicación se obtiene cuando alguien escanea la placa y permite compartir su ubicación desde su celular. Esto nos permite ofrecer un producto ligero, resistente al agua y sin cuotas mensuales.",
    },
    {
      question: "¿Tengo que pagar una suscripción mensual?",
      answer:
        "¡No! Al comprar tu placa Taggi, obtienes acceso de por vida a la plataforma básica sin costos ocultos ni mensualidades.",
    },
    {
      question: "¿Es resistente al agua?",
      answer:
        "Sí. Nuestras placas están diseñadas para la vida activa de tu mascota. Son resistentes al agua, lodo y juegos bruscos. El código QR está protegido para no borrarse con facilidad.",
    },
    {
      question: "¿Qué pasa si cambio de número de teléfono o me mudo?",
      answer:
        "Esa es la magia de Taggi. A diferencia de las placas grabadas tradicionales que tendrías que tirar, con Taggi solo entras a tu perfil, actualizas tus datos y listo. El código QR mostrará la información nueva automáticamente.",
    },
    {
      question: "¿Mi información personal es pública?",
      answer:
        "Tú tienes el control. En el modo 'En Casa' (seguro), solo se ve la información de la mascota. Tu teléfono permanece oculto. Solo si activas el 'Modo Perdido', se mostrarán los botones de contacto directo para que puedan llamarte.",
    },
    {
      question: "¿Necesito una app especial para escanear la placa?",
      answer:
        "No. Cualquier teléfono inteligente con cámara puede escanear el código QR. Esto facilita que cualquier persona que encuentre a tu mascota pueda ayudarte al instante.",
    },
    {
      question: "¿Cómo funcionan los pagos?",
      answer:
        "Por el momento aceptamos pagos mediante Transferencia Interbancaria (SPEI) o CoDi. Al finalizar tu pedido recibirás las instrucciones y verificaremos tu pago para enviar tu placa lo antes posible.",
    },
  ];

  return (
    <main className={styles.faqContainer}>
      <div className={styles.faqHeader}>
        <h1>Preguntas Frecuentes</h1>
        <p>Todo lo que necesitas saber para proteger a tu mejor amigo.</p>
      </div>

      <div className={styles.accordion}>
        {faqs.map((item, index) => (
          <div
            key={index}
            className={`${styles.item} ${activeIndex === index ? styles.active : ""}`}
          >
            <button
              className={styles.trigger}
              onClick={() => toggleItem(index)}
              aria-expanded={activeIndex === index}
            >
              <h3 className={styles.question}>{item.question}</h3>
              <FaChevronDown className={styles.icon} />
            </button>
            <div
              className={`${styles.contentWrapper} ${activeIndex === index ? styles.open : ""}`}
            >
              <div className={styles.answer}>
                <div className={styles.answerInner}>{item.answer}</div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}
