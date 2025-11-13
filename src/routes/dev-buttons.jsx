import { createFileRoute } from "@tanstack/react-router";
import Button from "../components/Button";
import pageStyles from "../styles/dev-buttons.module.css";
import buttonStyles from "../components/Button/styles.module.css";

export const Route = createFileRoute("/dev-buttons")({
  component: DevButtonShowcase,
});

function DevButtonShowcase() {
  return (
    <main className={pageStyles.container}>
      <h1>Escaparate de Botones</h1>
      <p>
        Esta página muestra todas las variantes y estados de nuestro componente
        <code>Button</code>.
      </p>

      <section className={pageStyles.section}>
        <h2>Variante: "primary"</h2>
        <div className={pageStyles.buttonGrid}>
          <div className={pageStyles.buttonContainer}>
            <Button variant="primary">Primary</Button>
            <span>Default</span>
          </div>

          <div className={pageStyles.buttonContainer}>
            <Button variant="primary" className={buttonStyles.forceHover}>
              Primary
            </Button>
            <span>:hover</span>
          </div>

          <div className={pageStyles.buttonContainer}>
            <Button variant="primary" className={buttonStyles.forceActive}>
              Primary
            </Button>
            <span>:active</span>
          </div>

          <div className={pageStyles.buttonContainer}>
            <Button variant="primary" disabled>
              Primary
            </Button>
            <span>:disabled</span>
          </div>
        </div>
      </section>

      <section className={pageStyles.section}>
        <h2>Variante: "secondary"</h2>
        <div className={pageStyles.buttonGrid}>
          <div className={pageStyles.buttonContainer}>
            <Button variant="secondary">Secondary</Button>
            <span>Default</span>
          </div>
          <div className={pageStyles.buttonContainer}>
            <Button variant="secondary" className={buttonStyles.forceHover}>
              Secondary
            </Button>
            <span>:hover</span>
          </div>
          <div className={pageStyles.buttonContainer}>
            <Button variant="secondary" className={buttonStyles.forceActive}>
              Secondary
            </Button>
            <span>:active</span>
          </div>
          <div className={pageStyles.buttonContainer}>
            <Button variant="secondary" disabled>
              Secondary
            </Button>
            <span>:disabled</span>
          </div>
        </div>
      </section>

      <section className={pageStyles.section}>
        <h2>Variante: "destructive"</h2>
        <div className={pageStyles.buttonGrid}>
          <div className={pageStyles.buttonContainer}>
            <Button variant="destructive">Destructive</Button>
            <span>Default</span>
          </div>
          <div className={pageStyles.buttonContainer}>
            <Button variant="destructive" className={buttonStyles.forceHover}>
              Destructive
            </Button>
            <span>:hover</span>
          </div>
          <div className={pageStyles.buttonContainer}>
            <Button variant="destructive" className={buttonStyles.forceActive}>
              Destructive
            </Button>
            <span>:active</span>
          </div>
          <div className={pageStyles.buttonContainer}>
            <Button variant="destructive" disabled>
              Destructive
            </Button>
            <span>:disabled</span>
          </div>
        </div>
      </section>

      <section className={pageStyles.section}>
        <h2>Como un {`<Link>`} de Router</h2>
        <div className={pageStyles.buttonGrid}>
          <div className={pageStyles.buttonContainer}>
            <Button to="/" variant="primary">
              Link Primario
            </Button>
            <span>Link (primary)</span>
          </div>
          <div className={pageStyles.buttonContainer}>
            <Button to="/products" variant="secondary">
              Link Secundario
            </Button>
            <span>Link (secondary)</span>
          </div>
        </div>
      </section>
    </main>
  );
}
