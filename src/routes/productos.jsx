import { createFileRoute, Link } from "@tanstack/react-router";
import { productsQueryOptions, useProducts } from "../data/products/index.js";
import ProductCard from "../components/ProductCard/index.jsx";
import styles from "../styles/productos.module.css";
import Button from "../components/Button/index.jsx";

export const Route = createFileRoute("/productos")({
  component: RouteComponent,
  loader: async ({ context }) => {
    const queryClient = context.queryClient;
    await queryClient.ensureQueryData(productsQueryOptions);
  },
  pendingComponent: () => <div style={{ padding: "20px" }}>Cargando...</div>,
});

function RouteComponent() {
  const { data: products = [] } = useProducts();

  return (
    <main className={styles.productsPageContainer}>
      <section className={styles.productHeroSection}>
        <h1>Nuestros Productos</h1>
        <p>
          Placas QR duraderas, seguras y diseñadas para la vida real de tu
          mascota.
        </p>
      </section>

      <section className={styles.productsListSection}>
        <h2>Elige tu Taggi</h2>

        <div className={styles.productsGrid}>
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>
      <section className={styles.clinicCtaSection}>
        <h3>¿Eres una Clínica o Veterinaria?</h3>
        <p>
          Ofrecemos precios de mayoreo y un portal de gestión para nuestros
          socios veterinarios, refugios y tiendas.
        </p>
        <Link to="/contacto">
          <Button variant="secondary" className={styles.ctaButton}>
            Contactar a Ventas
          </Button>
        </Link>
      </section>
    </main>
  );
}
