import { Link } from "@tanstack/react-router";
import logo from "../../assets/Logo.svg";
import styles from "./styles.module.css";
import { useAuth } from "../../data/auth";
import {
  FaPaw,
  FaUser,
  FaUserPlus,
  FaSignOutAlt,
  FaTag,
  FaShoppingCart,
} from "react-icons/fa";
import { useCart } from "../../context/Cart";
import CartModal from "../CartModal";

function Header() {
  const { user, logout } = useAuth();
  const { setIsCartOpen, cartCount } = useCart();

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
            <Link to="/contacto" activeProps={{ className: styles.active }}>
              Contacto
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
            <button
              className={styles.cartButton}
              onClick={() => setIsCartOpen(true)}
            >
              <FaShoppingCart className={styles.cartIcon} />
              {cartCount > 0 && (
                <span className={styles.badge}>{cartCount}</span>
              )}
            </button>
          </div>
        </nav>
      </header>

      <CartModal />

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

        <button
          className={styles.mobileLink}
          onClick={() => setIsCartOpen(true)}
        >
          <div style={{ position: "relative" }}>
            <FaShoppingCart className={styles.icon} />
            {cartCount > 0 && (
              <span className={styles.mobileBadge}>{cartCount}</span>
            )}
          </div>
          <span>Carrito</span>
        </button>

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
