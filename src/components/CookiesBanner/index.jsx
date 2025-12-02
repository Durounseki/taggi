import { useState, useEffect } from "react";
import styles from "./styles.module.css";
import Button from "../Button";

export default function CookieBanner() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const hasAcknowledged = localStorage.getItem("taggi_cookie_ack");
    if (!hasAcknowledged) {
      const timer = setTimeout(() => setIsVisible(true), 1000);
      return () => clearTimeout(timer);
    }
  }, []);

  const handleAccept = () => {
    localStorage.setItem("taggi_cookie_ack", "true");
    setIsVisible(false);
  };

  if (!isVisible) return null;

  return (
    <div className={styles.banner}>
      <div className={styles.content}>
        <p>
          Usamos cookies para mejorar tu experiencia y mantener tu sesión
          segura. Al continuar navegando, aceptas nuestra{" "}
          <a className={styles.link} href="/cookies">
            Política de Cookies
          </a>
          .
        </p>
      </div>
      <Button variant="primary" onClick={handleAccept}>
        Entendido
      </Button>
    </div>
  );
}
