import { Link } from "@tanstack/react-router";
import { FaFacebook, FaInstagram, FaTiktok, FaWhatsapp } from "react-icons/fa";
import styles from "./styles.module.css";
import logo from "../../assets/Logo.svg";

function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className={styles.footerContent}>
        <div className={styles.col}>
          <Link to="/">
            <img src={logo} alt="Taggi" className={styles.footerLogo} />
          </Link>
          <p className={styles.tagline}>
            Tecnología que protege a quien más amas.
          </p>
          <div className={styles.socials}>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram"
            >
              <FaInstagram />
            </a>
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noreferrer"
              aria-label="Facebook"
            >
              <FaFacebook />
            </a>
            <a
              href="https://tiktok.com"
              target="_blank"
              rel="noreferrer"
              aria-label="TikTok"
            >
              <FaTiktok />
            </a>
          </div>
        </div>

        <div className={styles.col}>
          <h4>Tienda</h4>
          <Link to="/productos">Placas QR</Link>
          <Link to="/carrito">Mi Carrito</Link>
        </div>

        <div className={styles.col}>
          <h4>Ayuda</h4>
          <Link to="/preguntas-frecuentes">Preguntas Frecuentes</Link>
          <Link to="/" hash="como-funciona">
            ¿Cómo funciona?
          </Link>
          <Link to="/contacto">Contacto</Link>
          <a href="https://wa.me/1234567890" className={styles.whatsappLink}>
            <FaWhatsapp /> Soporte WhatsApp
          </a>
        </div>

        <div className={styles.col}>
          <h4>Legal</h4>
          <Link to="/privacidad">Aviso de Privacidad</Link>
          <Link to="/terminos">Términos y Condiciones</Link>
          <Link to="/cookies">Política de Cookies</Link>
        </div>
      </div>

      <div className={styles.copyright}>
        <p>&copy; {currentYear} Taggi. Hecho con ❤️ en México.</p>
      </div>
    </footer>
  );
}

export default Footer;
