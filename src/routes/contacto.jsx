import { createFileRoute } from "@tanstack/react-router";
import { FaWhatsapp, FaEnvelope } from "react-icons/fa";
import styles from "../styles/contacto.module.css";
import { useState } from "react";

export const Route = createFileRoute("/contacto")({
  component: RouteComponent,
});

function RouteComponent() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError(null);

    const formData = new FormData(e.target);
    const data = {
      name: formData.get("name"),
      email: formData.get("email"),
      message: formData.get("message"),
    };

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });

      if (!res.ok) {
        throw new Error("Hubo un problema al enviar el mensaje.");
      }

      setSubmitted(true);
    } catch (err) {
      console.error(err);
      setError("No pudimos enviar tu mensaje. Por favor intenta de nuevo.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className={styles.contactContainer}>
      <div className={styles.contentWrapper}>
        <div className={styles.headerSection}>
          <h1>Contáctanos</h1>
          <p>
            ¿Tienes dudas sobre cómo funciona Taggi o necesitas ayuda con tu
            pedido? Estamos aquí para escucharte.
          </p>

          <div className={styles.contactMethods}>
            <a
              href="https://wa.me/5215512345678"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.whatsappButton}
            >
              <FaWhatsapp size={24} />
              Enviar WhatsApp
            </a>

            <a href="mailto:hola@taggi.mx" className={styles.emailLink}>
              <FaEnvelope size={20} />
              hola@taggi.mx
            </a>
          </div>
        </div>

        <div className={styles.formSection}>
          {submitted ? (
            <div style={{ textAlign: "center", padding: "2rem" }}>
              <h3 style={{ color: "var(--color-success)", fontSize: "1.5rem" }}>
                ¡Mensaje enviado!
              </h3>
              <p
                style={{
                  marginTop: "1rem",
                  color: "var(--color-text-secondary)",
                }}
              >
                Hemos recibido tu mensaje correctamente. Te responderemos al
                correo proporcionado lo antes posible.
              </p>
              <button
                onClick={() => setSubmitted(false)}
                className={styles.submitButton}
                style={{ marginTop: "2rem" }}
              >
                Enviar otro mensaje
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className={styles.contactForm}>
              <div className={styles.formGroup}>
                <label htmlFor="name">Nombre</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  placeholder="Tu nombre"
                  required
                  disabled={isSubmitting}
                />
              </div>

              <div className={styles.formGroup}>
                <label htmlFor="email">Correo Electrónico</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  placeholder="tucorreo@ejemplo.com"
                  required
                  disabled={isSubmitting}
                />
              </div>

              <div className={styles.formGroup}>
                <label htmlFor="message">Mensaje</label>
                <textarea
                  id="message"
                  name="message"
                  placeholder="¿En qué podemos ayudarte?"
                  required
                  disabled={isSubmitting}
                ></textarea>
              </div>

              {error && (
                <p style={{ color: "var(--color-error)", fontSize: "0.9rem" }}>
                  {error}
                </p>
              )}

              <button
                type="submit"
                className={styles.submitButton}
                disabled={isSubmitting}
              >
                {isSubmitting ? "Enviando..." : "Enviar Mensaje"}
              </button>
            </form>
          )}
        </div>
      </div>
    </main>
  );
}
