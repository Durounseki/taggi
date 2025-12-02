import { createFileRoute } from "@tanstack/react-router";
import styles from "../styles/legal.module.css";

export const Route = createFileRoute("/terminos")({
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
      <h1>Términos y Condiciones de Uso</h1>
      <p className={styles.lastUpdated}>Última actualización: {currentDate}</p>

      <p>
        Bienvenido a <strong>Taggi</strong>. Al acceder a nuestro sitio web,
        comprar nuestros productos o utilizar nuestra aplicación web, aceptas
        cumplir con los siguientes Términos y Condiciones. Por favor, léelos
        detenidamente.
      </p>

      <h2>1. Descripción del Servicio</h2>
      <p>
        Taggi ofrece placas de identificación para mascotas que incluyen un
        código QR único ("Placas Inteligentes"). Este código, al ser escaneado,
        redirige a un perfil digital alojado en nuestra plataforma donde se
        muestra la información de la mascota y, en caso de emergencia, los datos
        de contacto del dueño.
      </p>
      <p>
        <strong>Aclaración importante:</strong> Nuestros productos funcionan con
        tecnología pasiva (Códigos QR). <strong>No son dispositivos GPS</strong>{" "}
        ni ofrecen rastreo satelital en tiempo real. La funcionalidad de
        ubicación depende de que un tercero escanee la placa y permita compartir
        su ubicación a través de su dispositivo móvil.
      </p>

      <h2>2. Cuentas y Seguridad</h2>
      <p>
        Para utilizar las funciones de Taggi, debes registrarte y crear una
        cuenta.
      </p>
      <ul>
        <li>
          Eres responsable de mantener la confidencialidad de tu contraseña.
        </li>
        <li>
          Eres responsable de toda la actividad que ocurra bajo tu cuenta.
        </li>
        <li>
          Te comprometes a proporcionar información verídica y actualizada sobre
          tu mascota y tus datos de contacto.
        </li>
      </ul>

      <h2>3. Precios y Productos</h2>
      <p>
        Todos los precios mostrados en el sitio web están expresados en{" "}
        <strong>Pesos Mexicanos (MXN)</strong> e incluyen IVA, salvo que se
        indique lo contrario. Nos reservamos el derecho de modificar los precios
        o discontinuar productos en cualquier momento sin previo aviso.
      </p>

      <h2>4. Pagos, Facturación y CoDi</h2>
      <p>
        Actualmente, procesamos las órdenes mediante métodos de pago manuales y
        electrónicos directos.
      </p>

      <h3>4.1 Métodos de Pago Aceptados</h3>
      <ul>
        <li>
          <strong>Transferencia Interbancaria (SPEI):</strong> Se proporcionarán
          los datos de la cuenta CLABE al finalizar tu pedido.
        </li>
        <li>
          <strong>CoDi (Cobro Digital):</strong> Puedes realizar el pago
          escaneando el código QR de pago desde tu aplicación bancaria.
        </li>
      </ul>

      <h3>4.2 Confirmación de Pago</h3>
      <p>
        Debido a la naturaleza de las transferencias manuales, tu orden
        permanecerá en estado <strong>"Pendiente"</strong> hasta que confirmemos
        la recepción de los fondos en nuestra cuenta.
      </p>
      <p>
        Deberás enviar tu comprobante de pago vía WhatsApp o correo electrónico
        según las instrucciones mostradas al finalizar la compra. Si no
        recibimos el comprobante o el pago en un lapso de 48 horas, la orden
        podrá ser cancelada automáticamente.
      </p>

      <h2>5. Envíos y Entregas</h2>
      <p>
        Realizamos envíos a toda la República Mexicana. Los tiempos de entrega
        comienzan a contar <strong>una vez confirmado el pago</strong>, no al
        momento de realizar el pedido.
      </p>
      <ul>
        <li>
          El tiempo estimado de entrega estándar es de 3 a 7 días hábiles,
          dependiendo de tu ubicación.
        </li>
        <li>
          Taggi no se hace responsable por retrasos imputables a la paquetería
          (situaciones climáticas, zonas extendidas, etc.), aunque te ayudaremos
          a gestionar cualquier incidencia.
        </li>
      </ul>

      <h2>6. Política de Devoluciones y Garantía</h2>
      <h3>6.1 Defectos de Fábrica</h3>
      <p>
        Si tu placa llega dañada o el código QR es ilegible por un defecto de
        impresión, tienes un plazo de 5 días naturales tras recibir el producto
        para reportarlo. Te enviaremos una reposición sin costo alguno.
      </p>

      <h3>6.2 Productos Personalizados</h3>
      <p>
        Dado que las placas están vinculadas a un ID único, no aceptamos
        devoluciones por "cambio de opinión" una vez que la placa ha sido
        vinculada a una cuenta o utilizada, salvo defecto de fábrica.
      </p>

      <h2>7. Limitación de Responsabilidad</h2>
      <p>
        Taggi es una herramienta de ayuda para la identificación y recuperación
        de mascotas, pero:
      </p>
      <ul>
        <li>
          <strong>No garantizamos</strong> que una mascota perdida sea
          encontrada.
        </li>
        <li>
          No somos responsables si la persona que encuentra a la mascota decide
          no escanear la placa o no contactar al dueño.
        </li>
        <li>
          No somos responsables por fallas en la red de telecomunicaciones o
          falta de batería en el dispositivo de quien intenta escanear el
          código.
        </li>
      </ul>

      <h2>8. Modificaciones a los Términos</h2>
      <p>
        Podemos actualizar estos términos ocasionalmente. Te notificaremos sobre
        cambios significativos enviando un aviso a la dirección de correo
        electrónico asociada a tu cuenta o publicando un aviso visible en
        nuestro sitio.
      </p>

      <div className={styles.contactBox}>
        <p>
          Si tienes preguntas sobre estos términos o el proceso de pago,
          contáctanos en:
          <br />
          <strong>hola@taggi.mx</strong>
        </p>
      </div>
    </main>
  );
}
