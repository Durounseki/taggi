import styles from "./styles.module.css";
import Button from "../Button";
import { FaUser, FaUserPlus, FaGhost, FaTimes } from "react-icons/fa";
import { Link } from "@tanstack/react-router";

export default function AuthChoiceModal({ isOpen, onClose, onGuestContinue }) {
  if (!isOpen) return null;

  return (
    <div className={styles.overlay} onClick={onClose}>
      <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
        <button className={styles.closeButton} onClick={onClose}>
          <FaTimes />
        </button>

        <h2 className={styles.title}>¿Cómo quieres continuar?</h2>
        <p className={styles.description}>
          Inicia sesión para guardar tu historial de compras y gestionar tus
          mascotas fácilmente.
        </p>

        <div className={styles.actions}>
          <Link
            to="/iniciar-sesion"
            search={{ redirect: "/pagar" }}
            className={styles.fullWidth}
            onClick={onClose}
          >
            <Button variant="primary" className={styles.fullWidthButton}>
              <FaUser /> Iniciar Sesión
            </Button>
          </Link>

          <Link
            to="/registro"
            search={{ redirect: "/pagar" }}
            className={styles.fullWidth}
            onClick={onClose}
          >
            <Button variant="secondary" className={styles.fullWidthButton}>
              <FaUserPlus /> Crear Cuenta
            </Button>
          </Link>

          <div className={styles.divider}>
            <span>o</span>
          </div>

          <Button
            variant="outline"
            onClick={onGuestContinue}
            className={styles.fullWidthButton}
          >
            <FaGhost /> Continuar como Invitado
          </Button>
        </div>
      </div>
    </div>
  );
}
