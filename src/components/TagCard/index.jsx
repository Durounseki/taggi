import styles from "./styles.module.css";
import Button from "../../components/Button";

function TagCard({ tag }) {
  const handleDeactivate = (qrId) => {
    alert(`Implementar mutación para desactivar tag: ${qrId}`);
  };
  return (
    <div key={tag.id} className={styles.tagCard}>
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
          <Button variant="secondary" to={`/claim/${tag.qrId}`}>
            Activar Tag
          </Button>
        )}
      </div>
    </div>
  );
}

export default TagCard;
