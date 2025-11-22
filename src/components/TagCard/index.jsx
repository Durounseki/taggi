import styles from "./styles.module.css";
import Button from "../../components/Button";
import defaultImage from "../../assets/huella.svg";

function TagCard({ tag }) {
  const handleDeactivate = (qrId) => {
    alert(`Implementar mutación para desactivar tag: ${qrId}`);
  };
  const imageKey = tag.product.imageKey;
  const imageSrc = imageKey
    ? `/api/images/${imageKey}?size=thumbnail`
    : { defaultImage };
  const productName = tag.product?.name;

  return (
    <div key={tag.id} className={styles.tagCard}>
      <div className={styles.tagImageContainer}>
        <img src={imageSrc} alt={productName} className={styles.tagImage} />
      </div>
      <div className={styles.tagContent}>
        <h3 className={styles.tagId}>ID QR: {tag.qrId}</h3>
        <p className={styles.tagStatus}>
          Estado:{" "}
          <span style={{ color: tag.status === "ACTIVE" ? "green" : "red" }}>
            {tag.status}
          </span>
        </p>
        <div className={styles.tagActions}>
          {tag.status === "ACTIVE" ? (
            <>
              <Button variant="secondary" to={`/pet/${tag.petName}`}>
                Ver Perfil
              </Button>
              <Button
                variant="destructive"
                onClick={() => handleDeactivate(tag.qrId)}
              >
                Desactivar
              </Button>
            </>
          ) : (
            <Button variant="secondary" to={`/tags/${tag.qrId}`}>
              Activar Tag
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}

export default TagCard;
