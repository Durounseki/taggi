import { Link } from "@tanstack/react-router";

function NotFound() {
  return (
    <main>
      <h2>404 - Página No Encontrada</h2>
      <p>Lo sentimos, la página que buscas no existe.</p>
      <Link to="/">Volver al Inicio</Link>
    </main>
  );
}

export default NotFound;
