import ProgressiveImage from "../ProgressiveImage";
import styles from "./styles.module.css";

function ProductCard({ product }) {
  const { name, description, price, imageKey } = product;

  return (
    <div className={styles.productCard}>
      <ProgressiveImage
        srcKey={imageKey}
        alt={name}
        className={styles.productCardImage}
        // Define cómo debe comportarse la imagen en diferentes tamaños de pantalla
        sizes="(max-width: 768px) 90vw, (max-width: 1200px) 45vw, 30vw"
      />
      <div className={styles.productCardContent}>
        <h3 className={styles.productCardName}>{name}</h3>
        {description && (
          <p className={styles.productCardDescription}>{description}</p>
        )}
        <span className={styles.productCardPrice}>${price.toFixed(2)} MXN</span>
        <button className="cta-button">Comprar Ahora</button>
      </div>
    </div>
  );
}

export default ProductCard;
