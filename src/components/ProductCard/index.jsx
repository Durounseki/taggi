import { useEffect, useState } from "react";
import ProgressiveImage from "../ProgressiveImage";
import styles from "./styles.module.css";
import Button from "../Button";
import { FaPlus, FaMinus } from "react-icons/fa";
import { useCart } from "../../context/Cart";

function ProductCard({ product }) {
  const { addToCart, cartItems } = useCart();
  const { id, name, description, price, imageKey, stock } = product;

  const cartItem = cartItems.find(
    (item) => item.product.id === id && item.orderType === "STANDARD"
  );
  const quantityInCart = cartItem ? cartItem.quantity : 0;
  const availableToBuy = Math.max(0, stock - quantityInCart);
  const isPreorder = stock <= 0;
  const limit = isPreorder ? 10 : availableToBuy;

  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    if (!isPreorder && limit === 0) {
      setQuantity(0);
    } else if (quantity > limit) {
      setQuantity(limit);
    } else if (quantity === 0 && limit > 0) {
      setQuantity(1);
    }
  }, [limit, isPreorder, quantity]);

  const handleDecrement = () => {
    setQuantity((prev) => {
      const current = prev === "" ? 1 : parseInt(prev);
      if (current > 1) return current - 1;
      return current;
    });
  };

  const handleIncrement = () => {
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
    if (isNaN(num) || num < 1) {
      setQuantity(1);
    } else if (num > limit) {
      setQuantity(limit);
    }
  };

  const handleBuy = () => {
    if (quantity > 0) {
      const orderType = isPreorder ? "PREORDER" : "STANDARD";
      addToCart(product, quantity, orderType);
      setQuantity(1);
    }
  };

  const isOutOfStockForUser = !isPreorder && limit === 0;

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
            {isPreorder ? (
              <span>SOBRE PEDIDO</span>
            ) : (
              <>
                <span>EN TIENDA</span>
                <span>{availableToBuy}</span>
              </>
            )}
          </div>
        </div>
        <div className={styles.productCardActions}>
          {isPreorder && (
            <p className={styles.preorderMessage}>
              Este producto se enviará cuando esté disponible.
            </p>
          )}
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
              disabled={quantity >= limit}
              className={styles.plusButton}
            >
              <FaPlus />
            </button>
          </div>
          <Button
            className={styles.productCardButton}
            onClick={handleBuy}
            disabled={quantity < 1 || isOutOfStockForUser}
            variant={isPreorder ? "secondary" : "primary"}
          >
            {isPreorder ? "Reservar" : "Agregar"}
          </Button>
        </div>
      </div>
    </div>
  );
}

export default ProductCard;
