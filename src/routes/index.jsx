import { createFileRoute } from "@tanstack/react-router";
import { Link } from "@tanstack/react-router";
import heroImgWide from "../assets/chato2.jpg";
import heroImgNarrow from "../assets/chato.jpg";

import step1Img from "../assets/taggi_step01.png";
import step2Img from "../assets/taggi_step03.png";
import step3Img from "../assets/taggi_step06.png";

import styles from "../styles/index.module.css";
import Button from "../components/Button";
import Carousel from "../components/Carousell";
import WhyTaggi from "../components/WhyTaggi";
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
          <Button to="/productos" variant="primary" id={styles.heroButton}>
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

      <WhyTaggi />

      <section className={styles.howItWorksSection} id="como-funciona">
        <h2>Protección en 3 Pasos</h2>
        <p className={styles.sectionSubtitle}>
          Nuestra misión es simple: usar tecnología para mantener segura a tu
          familia de cuatro patas.
        </p>

        <div className={styles.stepsWrapper}>
          <div className={styles.stepRow}>
            <div className={styles.stepContent}>
              <span className={styles.stepNumber}>01</span>
              <h3>Elige y Personaliza</h3>
              <p>
                Selecciona tu diseño favorito. Al recibirlo, escanea el QR para
                activar la placa y crear el perfil de tu mascota con su foto y
                sus datos básicos.
              </p>
            </div>
            <div className={styles.stepImageContainer}>
              <img
                src={step1Img}
                alt="Taggi tag design"
                className={styles.stepImage}
              />
            </div>
          </div>

          <div className={styles.stepRowReverse}>
            <div className={styles.stepContent}>
              <span className={styles.stepNumber}>02</span>
              <h3>Privacidad Primero</h3>
              <p>
                En el día a día, el perfil de tu mascota es privado. Si alguien
                curioso escanea la placa, verá la foto y datos de tu mascota,
                pero tu número de teléfono permanecerá oculto.
              </p>
            </div>
            <div className={styles.stepImageContainer}>
              <img
                src={step2Img}
                alt="Pet profile in safe mode"
                className={styles.stepImage}
              />
            </div>
          </div>

          <div className={styles.stepRow}>
            <div className={styles.stepContent}>
              <span className={styles.stepNumber}>03</span>
              <h3>Modo Perdido</h3>
              <p>
                Si tu mascota se pierde, activa la alerta en la app. El perfil
                cambiará automáticamente para mostrar botones de contacto
                directo a quien escanee la placa.
              </p>
            </div>
            <div className={styles.stepImageContainer}>
              <img
                src={step3Img}
                alt="Pet profile in lost mode"
                className={styles.stepImage}
              />
            </div>
          </div>
        </div>
      </section>

      <section className={styles.ctaSection}>
        <h2>¿Listo para darle la mejor protección?</h2>
        <p>
          Elige la placa Taggi que va con el estilo de tu mascota hoy mismo.
        </p>
        <Link to="/products" className={styles.ctaButton}>
          Comprar Taggi
        </Link>
      </section>
    </main>
  );
}
