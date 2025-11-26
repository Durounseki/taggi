import { createFileRoute, useNavigate, Link } from "@tanstack/react-router";
import { useState, useEffect } from "react";
import { useCart } from "../context/Cart";
import { useAuth } from "../data/auth";
import { useCreateOrder } from "../data/orders";
import Button from "../components/Button";
import styles from "../styles/pagar.module.css";
import qrCodePlaceholder from "../assets/qrcode_placeholder.png";
import {
  FaMoneyBillWave,
  FaCreditCard,
  FaQrcode,
  FaCheckCircle,
  FaArrowRight,
  FaClock,
  FaTruck,
} from "react-icons/fa";

export const Route = createFileRoute("/pagar")({
  component: RouteComponent,
});

function RouteComponent() {
  const { cartItems, cartTotal } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();
  const createOrder = useCreateOrder();

  const [paymentMethod, setPaymentMethod] = useState("CARD");
  const [guestEmail, setGuestEmail] = useState("");
  const [orderSuccessData, setOrderSuccessData] = useState(null);

  const [shipping, setShipping] = useState({
    name: "",
    address: "",
    city: "",
    state: "",
    zip: "",
    phone: "",
  });

  useEffect(() => {
    if (user) {
      setShipping((prev) => ({
        ...prev,
        name: user.name || "",
        phone: user.phone || "",
      }));
    }
  }, [user]);

  if (cartItems.length === 0 && !orderSuccessData) {
    return (
      <main className={styles.container}>
        <div className={styles.emptyState}>
          <h2>Tu carrito está vacío</h2>
          <Link to="/productos">Ir a la tienda</Link>
        </div>
      </main>
    );
  }

  const handleShippingChange = (e) => {
    setShipping({ ...shipping, [e.target.name]: e.target.value });
  };

  const handlePayment = () => {
    if (!user && !guestEmail) {
      alert("Por favor ingresa un correo electrónico.");
      return;
    }
    if (
      !shipping.name ||
      !shipping.address ||
      !shipping.zip ||
      !shipping.phone
    ) {
      alert("Por favor completa los datos de envío obligatorios.");
      return;
    }

    createOrder.mutate(
      {
        items: cartItems,
        total: cartTotal,
        paymentMethod,
        guestEmail: user ? user.email : guestEmail,
        shippingDetails: shipping,
      },
      {
        onSuccess: (data) => {
          setOrderSuccessData(data);
          window.scrollTo(0, 0);
        },
        onError: (error) => {
          alert(error.message);
        },
      }
    );
  };

  const handleActivateNow = (qrId) => {
    if (user) {
      navigate({ to: "/perfil/mascotas/nueva", search: { qrId } });
    } else {
      navigate({
        to: "/registro",
        search: { qrId, email: guestEmail || undefined },
      });
    }
  };

  if (orderSuccessData) {
    const { status, purchasedTags, orderId } = orderSuccessData;
    const isPending = status === "PENDING";
    const tags = purchasedTags || [];
    const isSingleItem = tags.length === 1;

    return (
      <main className={styles.container}>
        <div className={styles.successCard}>
          {isPending ? (
            <FaClock
              className={styles.successIcon}
              style={{ color: "#f59e0b" }}
            />
          ) : (
            <FaCheckCircle className={styles.successIcon} />
          )}

          <h1>{isPending ? "Pedido Recibido" : "¡Gracias por tu compra!"}</h1>
          <p>Orden #{orderId.slice(-6)}</p>

          {isPending && (
            <div className={styles.bankInfo}>
              <h3 style={{ color: "#92400e" }}>⚠️ Pago Pendiente</h3>
              <p>
                Tus productos han sido reservados por <strong>24 horas</strong>.
              </p>

              <hr
                style={{
                  margin: "1rem 0",
                  border: "0",
                  borderTop: "1px solid #ddd",
                }}
              />

              {paymentMethod === "TRANSFER" && (
                <>
                  <p>
                    <strong>Banco:</strong> BBVA
                  </p>
                  <p>
                    <strong>CLABE:</strong> 012 345 67890123456 7
                  </p>
                  <p>
                    <strong>Beneficiario:</strong> Taggi Pet ID
                  </p>
                  <p>
                    <strong>Referencia:</strong> {orderId.slice(-6)}
                  </p>
                </>
              )}

              {paymentMethod === "CODI" && (
                <div style={{ textAlign: "center" }}>
                  <p style={{ marginBottom: "1rem" }}>
                    Escanea este código desde la app de tu banco:
                  </p>
                  <img
                    src={qrCodePlaceholder}
                    alt="Código CoDi"
                    style={{
                      width: "180px",
                      borderRadius: "8px",
                      border: "1px solid #ccc",
                      padding: "8px",
                      background: "white",
                    }}
                  />
                </div>
              )}

              <p style={{ marginTop: "1rem" }}>
                <strong>Monto a pagar:</strong> ${cartTotal.toFixed(2)} MXN
              </p>

              <div
                style={{
                  marginTop: "1.5rem",
                  backgroundColor: "white",
                  padding: "10px",
                  borderRadius: "8px",
                  fontSize: "0.9rem",
                }}
              >
                <p>
                  📷 Por favor envía tu comprobante a{" "}
                  <strong>pagos@taggi.mx</strong> para liberar tu pedido.
                </p>
              </div>
            </div>
          )}

          {!isPending && (
            <div className={styles.decisionSection}>
              <h2>¿Para quién es el Taggi?</h2>

              {isSingleItem ? (
                <div className={styles.singleTagDecision}>
                  <p>
                    Estás comprando un <strong>{tags[0].productName}</strong>.
                  </p>
                  <div className={styles.decisionButtons}>
                    <Button
                      onClick={() => handleActivateNow(tags[0].uniqueQrId)}
                    >
                      Es para mi mascota (Activar ahora)
                    </Button>
                    <Button
                      variant="secondary"
                      onClick={() => navigate({ to: "/" })}
                    >
                      Es un regalo (Activar después)
                    </Button>
                  </div>
                </div>
              ) : (
                <div className={styles.multiTagList}>
                  <p>
                    Has comprado {tags.length} Taggis. Puedes activarlos ahora o
                    esperar a que lleguen.
                  </p>
                  {tags.map((tag, index) => (
                    <div key={index} className={styles.tagItem}>
                      <span>{tag.productName}</span>
                      <button
                        className={styles.textLink}
                        onClick={() => handleActivateNow(tag.uniqueQrId)}
                      >
                        Activar este <FaArrowRight />
                      </button>
                    </div>
                  ))}
                  <Button
                    variant="secondary"
                    className={styles.marginTop}
                    onClick={() => navigate({ to: "/" })}
                  >
                    Finalizar sin activar
                  </Button>
                </div>
              )}

              <p className={styles.note}>
                Nota: Si eliges "Es un regalo", la placa se enviará inactiva y
                se activará cuando alguien la escanee por primera vez.
              </p>
            </div>
          )}

          {isPending && (
            <div style={{ marginTop: "2rem" }}>
              <Button
                onClick={() => navigate({ to: "/" })}
                variant="secondary"
                className={styles.marginTop}
              >
                Volver al Inicio
              </Button>
            </div>
          )}
        </div>
      </main>
    );
  }

  return (
    <main className={styles.container}>
      <h1 className={styles.title}>Finalizar Compra</h1>

      <div className={styles.checkoutGrid}>
        <div className={styles.formColumn}>
          <section className={styles.section}>
            <h3>Contacto</h3>
            {user ? (
              <div className={styles.userInfo}>
                <p>
                  Iniciaste sesión como: <strong>{user.email}</strong>
                </p>
              </div>
            ) : (
              <div className={styles.inputGroup}>
                <label>Correo Electrónico (para confirmar pedido)</label>
                <input
                  type="email"
                  value={guestEmail}
                  onChange={(e) => setGuestEmail(e.target.value)}
                  placeholder="tucorreo@ejemplo.com"
                  className={styles.input}
                />
              </div>
            )}
          </section>

          <section className={styles.section}>
            <h3>
              <FaTruck /> Dirección de Envío
            </h3>
            <div className={styles.shippingGrid}>
              <div className={styles.inputGroup}>
                <label>Nombre Completo del Recipiente</label>
                <input
                  name="name"
                  value={shipping.name}
                  onChange={handleShippingChange}
                  placeholder="Juan Pérez"
                  className={styles.input}
                />
              </div>
              <div className={styles.inputGroup}>
                <label>Teléfono (10 dígitos)</label>
                <input
                  name="phone"
                  value={shipping.phone}
                  onChange={handleShippingChange}
                  placeholder="5512345678"
                  className={styles.input}
                  type="tel"
                  maxLength={10}
                />
              </div>
              <div
                className={styles.inputGroup}
                style={{ gridColumn: "1 / -1" }}
              >
                <label>Calle y Número</label>
                <input
                  name="address"
                  value={shipping.address}
                  onChange={handleShippingChange}
                  placeholder="Av. Reforma 123, Int 4"
                  className={styles.input}
                />
              </div>
              <div className={styles.inputGroup}>
                <label>Código Postal</label>
                <input
                  name="zip"
                  value={shipping.zip}
                  onChange={handleShippingChange}
                  placeholder="06600"
                  className={styles.input}
                />
              </div>
              <div className={styles.inputGroup}>
                <label>Ciudad / Municipio</label>
                <input
                  name="city"
                  value={shipping.city}
                  onChange={handleShippingChange}
                  placeholder="Cuauhtémoc"
                  className={styles.input}
                />
              </div>
              <div className={styles.inputGroup}>
                <label>Estado</label>
                <input
                  name="state"
                  value={shipping.state}
                  onChange={handleShippingChange}
                  placeholder="CDMX"
                  className={styles.input}
                />
              </div>
            </div>
          </section>

          <section className={styles.section}>
            <h3>Método de Pago</h3>
            <div className={styles.paymentOptions}>
              <label
                className={`${styles.paymentOption} ${paymentMethod === "CARD" ? styles.selected : ""}`}
              >
                <input
                  type="radio"
                  name="payment"
                  value="CARD"
                  checked={paymentMethod === "CARD"}
                  onChange={(e) => setPaymentMethod(e.target.value)}
                />
                <FaCreditCard /> Tarjeta (Stripe Mock)
              </label>

              <label
                className={`${styles.paymentOption} ${paymentMethod === "TRANSFER" ? styles.selected : ""}`}
              >
                <input
                  type="radio"
                  name="payment"
                  value="TRANSFER"
                  checked={paymentMethod === "TRANSFER"}
                  onChange={(e) => setPaymentMethod(e.target.value)}
                />
                <FaMoneyBillWave /> Transferencia / Depósito
              </label>

              <label
                className={`${styles.paymentOption} ${paymentMethod === "CODI" ? styles.selected : ""}`}
              >
                <input
                  type="radio"
                  name="payment"
                  value="CODI"
                  checked={paymentMethod === "CODI"}
                  onChange={(e) => setPaymentMethod(e.target.value)}
                />
                <FaQrcode /> CoDi / QR
              </label>
            </div>

            {paymentMethod === "CARD" && (
              <div className={styles.mockCardForm}>
                <p>⚠️ Modo de prueba: El pago será aprobado automáticamente.</p>
              </div>
            )}

            {paymentMethod !== "CARD" && (
              <div
                className={styles.mockCardForm}
                style={{ backgroundColor: "#e6fffa", color: "#047481" }}
              >
                <p>
                  ℹ️ Se mostrarán las instrucciones de pago al confirmar la
                  orden.
                </p>
              </div>
            )}
          </section>
        </div>

        <div className={styles.summaryColumn}>
          <div className={styles.summaryCard}>
            <h3>Resumen</h3>
            <ul className={styles.summaryList}>
              {cartItems.map((item) => (
                <li key={item.product.id} className={styles.summaryItem}>
                  <span>
                    {item.quantity} x {item.product.name}
                  </span>
                  <span>
                    ${(item.product.price * item.quantity).toFixed(2)}
                  </span>
                </li>
              ))}
            </ul>
            <div className={styles.totalRow}>
              <span>Total</span>
              <span>${cartTotal.toFixed(2)} MXN</span>
            </div>

            <Button
              onClick={handlePayment}
              disabled={createOrder.isPending}
              className={styles.payButton}
            >
              {createOrder.isPending ? "Procesando..." : "Confirmar Orden"}
            </Button>
          </div>
        </div>
      </div>
    </main>
  );
}
