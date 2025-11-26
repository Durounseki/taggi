import { useState } from "react";
import { useCart } from "../../context/Cart";
import styles from "./styles.module.css";
import Button from "../Button";
import { FaTimes, FaTrash, FaMinus, FaPlus, FaClock } from "react-icons/fa";
import { useNavigate } from "@tanstack/react-router";
import { useAuth } from "../../data/auth";
import AuthChoiceModal from "../AuthChoiceModal";

export default function CartModal() {
  const {
    isCartOpen,
    setIsCartOpen,
    cartItems,
    removeFromCart,
    updateQuantity,
    cartTotal,
  } = useCart();

  const { user } = useAuth();
  const navigate = useNavigate();
  const [showAuthModal, setShowAuthModal] = useState(false);

  const handleCheckoutClick = () => {
    if (user) {
      setIsCartOpen(false);
      navigate({ to: "/pagar" });
    } else {
      setShowAuthModal(true);
    }
  };

  const handleGuestContinue = () => {
    setShowAuthModal(false);
    setIsCartOpen(false);
    navigate({ to: "/pagar" });
  };

  const handleGoToProducts = () => {
    setIsCartOpen(false);
    navigate({ to: "/productos" });
  };

  if (!isCartOpen) return null;

  return (
    <>
      <div className={styles.overlay} onClick={() => setIsCartOpen(false)}>
        <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
          <div className={styles.header}>
            <h2>Tu Carrito</h2>
            <button
              className={styles.closeButton}
              onClick={() => setIsCartOpen(false)}
            >
              <FaTimes />
            </button>
          </div>

          <div className={styles.body}>
            {cartItems.length === 0 ? (
              <div className={styles.emptyState}>
                <p>Tu carrito está vacío.</p>
                <Button onClick={handleGoToProducts} variant="secondary">
                  Ver Productos
                </Button>
              </div>
            ) : (
              <ul className={styles.itemsList}>
                {cartItems.map(({ product, quantity, orderType }) => (
                  <li
                    key={`${product.id}-${orderType}`}
                    className={styles.item}
                  >
                    <div className={styles.itemInfo}>
                      <h4>{product.name}</h4>

                      {orderType === "PREORDER" && (
                        <span className={styles.preorderBadge}>
                          <FaClock size={10} /> Sobre Pedido
                        </span>
                      )}
                      <span className={styles.price}>
                        ${(product.price * quantity).toFixed(2)} MXN
                      </span>
                    </div>

                    <div className={styles.itemControls}>
                      <div className={styles.quantityControl}>
                        <button
                          onClick={() =>
                            updateQuantity(product.id, orderType, quantity - 1)
                          }
                          disabled={quantity <= 1}
                        >
                          <FaMinus size={10} />
                        </button>
                        <span>{quantity}</span>
                        <button
                          onClick={() =>
                            updateQuantity(product.id, orderType, quantity + 1)
                          }
                        >
                          <FaPlus size={10} />
                        </button>
                      </div>
                      <button
                        className={styles.removeButton}
                        onClick={() => removeFromCart(product.id, orderType)}
                      >
                        <FaTrash />
                      </button>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>

          {cartItems.length > 0 && (
            <div className={styles.footer}>
              <div className={styles.totalRow}>
                <span>Total:</span>
                <span className={styles.totalAmount}>
                  ${cartTotal.toFixed(2)} MXN
                </span>
              </div>
              <Button
                className={styles.checkoutButton}
                onClick={handleCheckoutClick}
              >
                Proceder al Pago
              </Button>
            </div>
          )}
        </div>
      </div>

      <AuthChoiceModal
        isOpen={showAuthModal}
        onClose={() => {
          (setShowAuthModal(false), setIsCartOpen(false));
        }}
        onGuestContinue={handleGuestContinue}
      />
    </>
  );
}
