import { Link } from "@tanstack/react-router";
import logo from "../../assets/Logo.svg";
import styles from "./styles.module.css";
import { useAuth } from "../../data/auth";
import { FaPaw, FaUser, FaUserPlus, FaSignOutAlt, FaTag } from "react-icons/fa";

function Header() {
  const { user, logout } = useAuth();

  const handleLogout = (e) => {
    e.preventDefault();
    if (window.confirm("¿Estás segura de que deseas cerrar sesión?")) {
      logout.mutate();
    }
  };

  return (
    <>
      <header className={styles.mainHeader}>
        <nav className={styles.mainNav}>
          <Link to="/">
            <img className={styles.logo} src={logo} alt="Taggi-Logo" />
          </Link>
          <div className={styles.desktopLinks}>
            <Link to="/productos" activeProps={{ className: styles.active }}>
              Productos
            </Link>
            {!user ? (
              <Link to="/registro" activeProps={{ className: styles.active }}>
                Registrarse
              </Link>
            ) : (
              <>
                <Link to="/perfil" activeProps={{ className: styles.active }}>
                  Perfil
                </Link>
                <button className={styles.textButton} onClick={handleLogout}>
                  Cerrar sesión
                </button>
              </>
            )}
          </div>
        </nav>
      </header>

      <nav className={styles.mobileBottomNav}>
        <Link
          to="/"
          className={styles.mobileLink}
          activeProps={{ className: styles.active }}
        >
          <FaPaw className={styles.icon} />
          <span>Inicio</span>
        </Link>

        <Link
          to="/productos"
          className={styles.mobileLink}
          activeProps={{ className: styles.active }}
        >
          <FaTag className={styles.icon} />
          <span>Productos</span>
        </Link>

        {!user ? (
          <Link
            to="/registro"
            className={styles.mobileLink}
            activeProps={{ className: styles.active }}
          >
            <FaUserPlus className={styles.icon} />
            <span>Ingresar</span>
          </Link>
        ) : (
          <>
            <Link
              to="/perfil"
              className={styles.mobileLink}
              activeProps={{ className: styles.active }}
            >
              <FaUser className={styles.icon} />
              <span>Perfil</span>
            </Link>
            <button onClick={handleLogout} className={styles.mobileLink}>
              <FaSignOutAlt className={styles.icon} />
              <span>Salir</span>
            </button>
          </>
        )}
      </nav>
    </>
  );
}

export default Header;
