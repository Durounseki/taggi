import { useEffect, useState } from "react";
import ProgressiveImage from "../ProgressiveImage";
import styles from "./styles.module.css";
import Button from "../Button";
import { FaPlus, FaMinus } from "react-icons/fa";

function ProductCard({ product }) {
  const { name, description, price, imageKey, stock } = product;
  const [quantity, setQuantity] = useState(stock > 0 ? 1 : 0);
  console.log(product);
  useEffect(() => {
    setQuantity(stock > 0 ? 1 : 0);
  }, [stock]);

  const getLimit = () => (stock > 0 ? stock : 10);

  const handleDecrement = () => {
    setQuantity((prev) => {
      const current = prev === "" ? 1 : parseInt(prev);
      if (current > 1) return current - 1;
      return current;
    });
  };

  const handleIncrement = () => {
    const limit = getLimit();
    setQuantity((prev) => {
      const current = prev === "" ? 0 : parseInt(prev);
      if (current < limit) return current + 1;
      return current;
    });
  };

  const handleInputChange = (e) => {
    const val = e.target.value;
    if (val === "") {
      setQuantity("");
      return;
    }
    const num = parseInt(val);
    if (!isNaN(num)) {
      setQuantity(num);
    }
  };

  const handleBlur = () => {
    let num = parseInt(quantity);
    const limit = getLimit();
    if (isNaN(num) || num < 1) {
      setQuantity(1);
    } else if (num > limit) {
      setQuantity(limit);
    }
  };

  return (
    <div className={styles.productCard}>
      <ProgressiveImage
        srcKey={imageKey}
        alt={name}
        className={styles.productCardImage}
        sizes="(max-width: 768px) 90vw, (max-width: 1200px) 45vw, 30vw"
      />
      <div className={styles.productCardContent}>
        <h3 className={styles.productCardName}>{name}</h3>
        {description && (
          <p className={styles.productCardDescription}>{description}</p>
        )}
        <div className={styles.productCardDetails}>
          <div className={styles.productCardPrice}>${price.toFixed(2)} MXN</div>
          <div className={styles.productStock}>
            <>
              <span>{stock > 0 ? "EN TIENDA" : "AGOTADO"}</span>
              <span>{stock}</span>
            </>
          </div>
        </div>
        <div className={styles.productCardActions}>
          <div className={styles.productQuantitySelect}>
            <button
              type="button"
              onClick={handleDecrement}
              disabled={quantity !== "" && quantity <= 1}
              className={styles.minusButton}
            >
              <FaMinus />
            </button>
            <input
              type="number"
              className={styles.quantityInput}
              value={quantity}
              onChange={handleInputChange}
              onBlur={handleBlur}
              min="1"
              max={stock > 0 ? stock : 10}
            />
            <button
              type="button"
              onClick={handleIncrement}
              disabled={stock > 0 && quantity >= stock}
              className={styles.plusButton}
            >
              <FaPlus />
            </button>
          </div>
          <Button className={styles.productCardButton}>
            {stock > 0 ? "Comprar" : "Reservar"}
          </Button>
        </div>
      </div>
    </div>
  );
}

export default ProductCard;
