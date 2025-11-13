import { createFileRoute } from "@tanstack/react-router";
import { Link } from "@tanstack/react-router";
import heroImgWide from "../assets/chato2.jpg";
import heroImgNarrow from "../assets/chato.jpg";
import styles from "../styles/index.module.css";
import Button from "../components/Button";
import Carousel from "../components/Carousell";
import { productsQueryOptions, useProducts } from "../data/products";
import { FaChevronRight } from "react-icons/fa";

export const Route = createFileRoute("/")({
  component: RouteComponent,
  loader: async ({ context }) => {
    const queryClient = context.queryClient;
    await queryClient.ensureQueryData(productsQueryOptions);
  },
});

function RouteComponent() {
  const { data: products = [] } = useProducts();
  const slides = products.map((product) => {
    return {
      id: product.id,
      name: product.name,
      imageKey: product.imageKey,
      alt: product.name,
      description: `$ ${product.price} MXN`,
    };
  });
  console.log(slides);
  return (
    <main className="page-container">
      <section className={styles.heroSection}>
        <picture>
          <source media="(max-width: 767px)" srcSet={heroImgNarrow} />
          <source media="(min-width: 768px)" srcSet={heroImgWide} />
          <img
            src={heroImgWide}
            alt="A boxer dog sitting in tall grass with a pet tag."
            className={styles.heroImg}
          />
        </picture>
        <div className={styles.heroContent}>
          <h1>La Placa Inteligente para la Mascota que Amas</h1>
          <Button to="/products" variant="primary" id={styles.heroButton}>
            ¡Compra Taggi!
          </Button>
        </div>
      </section>
      <section className={styles.featuredProducts}>
        <div className={styles.featuredProductsHeader}>
          <h2>Elige tu Taggi</h2>
          <Link>
            Ver más <FaChevronRight />
          </Link>
        </div>
        {slides?.length > 0 && <Carousel slides={slides}></Carousel>}
      </section>
      <section className={styles.benefitsSection}>
        <h2>¿Por Qué Taggi?</h2>
        <div className={styles.benefitsGrid}>
          <div className={styles.benefitCard}>
            <h3>Perfil Centralizado</h3>
            <p>
              Toda la información de tu mascota en un solo lugar: vacunas,
              historial médico y contactos de emergencia.
            </p>
          </div>
          <div className={styles.benefitCard}>
            <h3>Notificaciones Instantáneas</h3>
            <p>
              Recibe una alerta en el momento en que alguien escanee el código
              QR de tu mascota perdida.
            </p>
          </div>
          <div className={styles.benefitCard}>
            <h3>Control de Privacidad</h3>
            <p>
              Tú decides qué información es pública. Activa el "Modo Perdido"
              para mostrar tu teléfono solo cuando sea necesario.
            </p>
          </div>
        </div>
      </section>
      <section className="how-it-works-section">
        <h2>¿Cómo Funciona?</h2>
        <div className="steps-container">
          <div className="step-card">
            <span>1</span>
            <h3>Elige tu Taggi</h3>
            <p>Compra una de nuestras placas QR duraderas y con estilo.</p>
          </div>
          <div className="step-card">
            <span>2</span>
            <h3>Activa el Perfil</h3>
            <p>
              Escanea el QR para crear la cuenta de tu mascota y añadir su
              información.
            </p>
          </div>
          <div className="step-card">
            <span>3</span>
            <h3>Vive Tranquilo</h3>
            <p>
              Tu mascota está protegida. Si se pierde, quien la encuentre puede
              contactarte al instante.
            </p>
          </div>
        </div>
      </section>
      <section className="about-us-section">
        <h2>Sobre Nosotros</h2>
        <p>
          Somos un equipo de dueños de mascotas y veterinarios con una misión
          simple: usar la tecnología para mantener seguras a nuestras familias
          de cuatro patas. Taggi nació en México, pensando en las necesidades de
          nuestras mascotas.
        </p>
      </section>
      <section className="cta-section">
        <h2>¿Listo para darle la mejor protección?</h2>
        <p>
          Elige la placa Taggi que va con el estilo de tu mascota hoy mismo.
        </p>
        <Link to="/products" className="cta-button">
          Comprar Taggi
        </Link>
      </section>
    </main>
  );
}
