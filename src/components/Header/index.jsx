import { useState, useEffect, useRef } from "react";
import { Link } from "@tanstack/react-router";
import logo from "../../assets/Logo.svg";
import styles from "./styles.module.css";
import { FaBars } from "react-icons/fa";

function Header() {
  const [isVisible, setIsVisible] = useState(true);
  const timeoutRef = useRef(null);
  const waitingTime = 2000;
  useEffect(() => {
    const handleScroll = () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
      setIsVisible(true);
      timeoutRef.current = setTimeout(() => {
        setIsVisible(false);
      }, waitingTime);
    };
    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, []);
  const handleMouseEnter = () => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    setIsVisible(true);
  };
  const handleMouseLeave = () => {
    timeoutRef.current = setTimeout(() => {
      setIsVisible(false);
    }, waitingTime);
  };
  const handleClick = () => {
    setIsVisible(true);
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
  };
  const headerClass = isVisible
    ? `${styles.mainHeader} ${styles.visible}`
    : `${styles.mainHeader} ${styles.hidden}`;

  const burgerButtonClass = !isVisible
    ? `${styles.burgerButton} ${styles.visible}`
    : `${styles.burgerButton} ${styles.hidden}`;

  return (
    <>
      <header
        className={headerClass}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
      >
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
      <FaBars
        className={burgerButtonClass}
        onClick={handleClick}
        aria-label="Abrir Menú"
      />
    </>
  );
}

export default Header;
