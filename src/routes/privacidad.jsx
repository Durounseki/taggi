import { createFileRoute } from "@tanstack/react-router";
import styles from "../styles/legal.module.css";

export const Route = createFileRoute("/privacidad")({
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
      <h1>Aviso de Privacidad</h1>
      <p className={styles.lastUpdated}>Última actualización: {currentDate}</p>

      <p>
        En <strong>Taggi</strong> (en adelante "nosotros" o "la Plataforma"),
        nos tomamos muy en serio la seguridad de tus datos y la de tu mascota.
        Este Aviso de Privacidad describe cómo recopilamos, usamos y protegemos
        la información personal que nos proporcionas a través de nuestra
        aplicación y sitio web.
      </p>

      <h2>1. ¿Qué información recopilamos?</h2>
      <p>
        Recopilamos información en diferentes etapas del uso de nuestros
        servicios, basándonos en los datos necesarios para que la placa
        inteligente funcione:
      </p>

      <h3>A. Información de la Cuenta (Dueño)</h3>
      <p>Cuando te registras o realizas una compra, recopilamos:</p>
      <ul>
        <li>Nombre completo.</li>
        <li>Correo electrónico (email).</li>
        <li>Número de teléfono celular.</li>
        <li>Contraseña (almacenada de forma encriptada).</li>
      </ul>

      <h3>B. Información de la Mascota</h3>
      <p>Para crear el perfil público de tu mascota, recopilamos:</p>
      <ul>
        <li>Nombre de la mascota.</li>
        <li>Fotografía.</li>
        <li>Características físicas (Especie, Raza, Color, Edad, Género).</li>
        <li>Descripción adicional o señas particulares.</li>
      </ul>
      <p>
        <em>
          Nota: En esta etapa no recopilamos historiales médicos ni cartillas de
          vacunación.
        </em>
      </p>

      <h3>C. Contactos de Emergencia</h3>
      <p>
        Datos de terceros que tú designas para ser contactados si tu mascota se
        pierde:
      </p>
      <ul>
        <li>Nombre del contacto.</li>
        <li>Número de teléfono.</li>
        <li>Parentesco/Relación.</li>
      </ul>
      <p>
        Al proporcionar estos datos, declaras tener el consentimiento de dichas
        personas para compartir su número con Taggi.
      </p>

      <h3>D. Información de Compras y Envíos</h3>
      <p>Si compras una placa física:</p>
      <ul>
        <li>
          Dirección de envío completa (Calle, Ciudad, Estado, Código Postal).
        </li>
        <li>Nombre del destinatario.</li>
        <li>
          Referencia de pago (No almacenamos números completos de tarjetas;
          estos son procesados por nuestro proveedor de pagos seguro).
        </li>
      </ul>

      <h3>E. Datos de Ubicación y Escaneo (Funcionalidad QR)</h3>
      <p>Cuando una tercera persona escanea la placa Taggi de tu mascota:</p>
      <ul>
        <li>
          Podemos recopilar la <strong>ubicación geográfica (GPS)</strong> del
          dispositivo que realizó el escaneo, siempre y cuando la persona que
          escanea otorgue el permiso en su navegador.
        </li>
        <li>Dirección IP del dispositivo que escanea.</li>
        <li>Hora y fecha del escaneo.</li>
      </ul>
      <p>
        Esta información se utiliza <strong>únicamente</strong> para enviarte
        una notificación de dónde fue vista tu mascota.
      </p>

      <h2>2. ¿Para qué usamos tu información?</h2>
      <p>Utilizamos tus datos para las siguientes finalidades:</p>
      <ol>
        <li>
          <strong>Perfil Público:</strong> Mostrar la información de tu mascota
          a quien escanee la placa QR.
        </li>
        <li>
          <strong>Modo Perdido:</strong> Permitir que quien encuentre a tu
          mascota pueda ver tu teléfono o el de tus contactos de emergencia
          (solo cuando tú actives este modo).
        </li>
        <li>
          <strong>Notificaciones de Seguridad:</strong> Enviarte alertas
          inmediatas si detectamos que tu placa ha sido escaneada.
        </li>
        <li>
          <strong>Logística:</strong> Procesar y enviar tus pedidos físicos a tu
          domicilio.
        </li>
        <li>
          <strong>Comunicación:</strong> Contactarte sobre actualizaciones de tu
          cuenta o cambios en el servicio.
        </li>
      </ol>

      <h2>3. Privacidad y "Modo Perdido"</h2>
      <p>
        Tu privacidad es nuestra prioridad. Diseñamos Taggi para que tú tengas
        el control:
      </p>
      <ul>
        <li>
          <strong>Estado "En Casa" (Seguro):</strong> Por defecto, cuando
          alguien escanea la placa, solo verá la foto y datos básicos de la
          mascota. <strong>Tu número de teléfono permanece oculto.</strong>
        </li>
        <li>
          <strong>Estado "Perdido":</strong> Si marcas a tu mascota como perdida
          en la app, el perfil público cambiará para mostrar botones de contacto
          directo (llamada/WhatsApp) hacia ti y tus contactos de emergencia.
        </li>
      </ul>

      <h2>4. Compartir información con terceros</h2>
      <p>
        No vendemos ni rentamos tus datos personales. Solo compartimos
        información en los siguientes casos:
      </p>
      <ul>
        <li>
          <strong>Proveedor de Envíos:</strong> Para entregar tu placa física.
        </li>
        <li>
          <strong>Procesador de Pagos:</strong> Para validar tu compra.
        </li>
        <li>
          <strong>Público en General:</strong> La información de la mascota (y
          tus datos de contacto solo si activas el Modo Perdido) será visible
          para cualquier persona que escanee el código QR físico.
        </li>
      </ul>

      <h2>5. Tus Derechos (ARCO)</h2>
      <p>
        Tienes derecho a Acceder, Rectificar, Cancelar u Oponerte al tratamiento
        de tus datos personales. Puedes editar tu perfil y el de tu mascota
        directamente en la aplicación en cualquier momento. Para eliminar tu
        cuenta definitivamente, contáctanos.
      </p>

      <div className={styles.contactBox}>
        <p>
          ¿Tienes dudas sobre tu privacidad? Contáctanos en:
          <br />
          <strong>hola@taggi.mx</strong>
        </p>
      </div>

      <h2>6. Cambios al Aviso de Privacidad</h2>
      <p>
        Nos reservamos el derecho de modificar este aviso. Cualquier cambio
        sustancial te será notificado a través del correo electrónico registrado
        o mediante una notificación en la aplicación.
      </p>
    </main>
  );
}
