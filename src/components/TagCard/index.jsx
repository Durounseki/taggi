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
      <header className={styles.tagCardHeader}>
        <div className={styles.tagImageContainer}>
          <img src={imageSrc} alt={productName} className={styles.tagImage} />
        </div>
        <div className={styles.tagDetails}>
          <h3 className={styles.tagId}>ID QR: {tag.uniqueQrId}</h3>
          {tag.status === "ACTIVE" ? (
            <p className={styles.tagStatus}>Mascota: {tag.pet.name}</p>
          ) : (
            <p className={styles.tagStatus}>Estado: No conectada</p>
          )}
        </div>
      </header>
      <div className={styles.tagContent}>
        <div className={styles.tagActions}>
          {tag.status === "ACTIVE" ? (
            <>
              <Button variant="secondary" to={`/mascotas/${tag.pet.id}`}>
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
            <Button
              variant="secondary"
              to={`/perfil/mascotas/nueva`}
              search={{ qrId: tag.uniqueQrId }}
            >
              Activar Tag
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}

export default TagCard;
