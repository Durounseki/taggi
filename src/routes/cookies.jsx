import { createFileRoute } from "@tanstack/react-router";
import styles from "../styles/legal.module.css";

export const Route = createFileRoute("/cookies")({
  component: RouteComponent,
});

function RouteComponent() {
  const currentDate = new Date().toLocaleDateString("es-MX", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <main className={styles.legalContainer}>
      <h1>Política de Cookies</h1>
      <p className={styles.lastUpdated}>Última actualización: {currentDate}</p>

      <p>
        En <strong>Taggi</strong>, utilizamos cookies y tecnologías similares
        para garantizar que nuestra plataforma funcione correctamente, sea
        segura y te ofrezca la mejor experiencia posible.
      </p>

      <h2>1. ¿Qué son las Cookies?</h2>
      <p>
        Una cookie es un pequeño archivo de texto que se almacena en tu
        navegador (en tu computadora o dispositivo móvil) cuando visitas un
        sitio web. Las cookies permiten que el sitio "recuerde" tus acciones o
        preferencias durante un tiempo determinado.
      </p>

      <h2>2. ¿Qué tipos de Cookies utilizamos?</h2>
      <p>
        Actualmente, utilizamos principalmente cookies que son esenciales para
        la operación del servicio. A continuación, explicamos las categorías:
      </p>

      <h3>A. Cookies Estrictamente Necesarias (Esenciales)</h3>
      <p>
        Estas cookies son fundamentales para que puedas navegar por el sitio web
        y usar sus funciones. Sin estas cookies, no podemos ofrecerte servicios
        básicos como:
      </p>
      <ul>
        <li>
          <strong>Autenticación:</strong> Saber cuándo has iniciado sesión para
          que no tengas que ingresar tu contraseña en cada página que visitas.
        </li>
        <li>
          <strong>Seguridad:</strong> Proteger tu cuenta contra accesos no
          autorizados.
        </li>
        <li>
          <strong>Carrito de Compras:</strong> Recordar qué productos has
          agregado a tu carrito mientras navegas.
        </li>
      </ul>
      <p>
        <em>
          No puedes desactivar estas cookies si deseas utilizar nuestra
          plataforma, ya que son necesarias para que el sistema funcione.
        </em>
      </p>

      <h3>B. Cookies de Rendimiento y Análisis (Opcionales)</h3>
      <p>
        Podemos utilizar herramientas de terceros (como Google Analytics) que
        utilizan cookies para recopilar información anónima sobre cómo los
        visitantes usan nuestro sitio. Por ejemplo:
      </p>
      <ul>
        <li>Qué páginas son las más visitadas.</li>
        <li>Si los usuarios reciben mensajes de error de páginas web.</li>
      </ul>
      <p>
        Estas cookies no recopilan información que te identifique personalmente;
        todos los datos son agregados y anónimos. Nos ayudan únicamente a
        mejorar el funcionamiento de nuestro sitio web.
      </p>

      <h2>3. Gestión de Cookies</h2>
      <p>
        La mayoría de los navegadores aceptan cookies automáticamente, pero
        puedes modificar la configuración de tu navegador para rechazar cookies
        si lo prefieres. Sin embargo, ten en cuenta que si desactivas las
        cookies esenciales (Categoría A), es posible que no puedas iniciar
        sesión o realizar compras en Taggi.
      </p>

      <h2>4. Cookies de Terceros</h2>
      <p>
        En el futuro, podríamos utilizar servicios externos (como pasarelas de
        pago o redes sociales) que también podrían establecer sus propias
        cookies. Te recomendamos revisar las políticas de privacidad de estos
        terceros para obtener más información sobre sus prácticas.
      </p>

      <div className={styles.contactBox}>
        <p>
          Si tienes dudas sobre el uso de cookies en nuestro sitio, contáctanos
          en:
          <br />
          <strong>hola@taggi.mx</strong>
        </p>
      </div>
    </main>
  );
}
