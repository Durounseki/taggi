import { Link } from "@tanstack/react-router";

function Header() {
  return (
    <header>
      <nav>
        <Link to="/">
          <h1>Taggi</h1>
        </Link>
        <div>
          <Link to="/productos">Productos</Link>
          <Link to="/iniciar-sesion">Iniciar Sesión</Link>
          <Link to="/registrarse">Registrarse</Link>
        </div>
      </nav>
    </header>
  );
}

export default Header;
