import { Link } from "@tanstack/react-router";
import logo from "../../assets/Logo.svg";
import styles from "./styles.module.css";

function Header() {
  return (
    <header className={styles.mainHeader}>
      <nav className={styles.mainNav}>
        <Link to="/">
          <img className={styles.logo} src={logo} alt="Taggi-Logo" />
        </Link>
        <div className={styles.navLinks}>
          <Link to="/productos">Productos</Link>
          <Link to="/iniciar-sesion">Iniciar Sesión</Link>
          <Link to="/registrarse">Registrarse</Link>
        </div>
      </nav>
    </header>
  );
}

export default Header;
