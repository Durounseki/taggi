import styles from "./styles.module.css";
import { FaMars, FaVenus } from "react-icons/fa";
import Button from "../../Button";

function PetDetails({ pet, isOwner }) {
  const isPrivateView = isOwner || pet.vetId;

  const renderDetail = (label, value) => (
    <div className={styles.detailRow}>
      <span className={styles.detailLabel}>{label}</span>
      <span className={styles.detailValue}>{value}</span>
    </div>
  );

  const petStateClass = pet.isLost
    ? `${styles.petState} ${styles.isLost}`
    : `${styles.petState} ${styles.isSafe}`;

  return (
    <div className={styles.detailsGrid}>
      <div className={styles.petDetailsHeader}>
        {isPrivateView && (
          <Button className={styles.petEditButton}>Editar</Button>
        )}
        <h1>{pet.name}</h1>
        <p className={petStateClass}>En Casa</p>
        <p>
          {pet.breed || pet.species},{" "}
          {pet.gender === "Macho" ? (
            <FaMars />
          ) : pet.gender === "Hembra" ? (
            <FaVenus />
          ) : (
            ""
          )}
        </p>
      </div>
      <section className={styles.petDescription}>
        {pet.description && (
          <p className={styles.description}>{pet.description}</p>
        )}
      </section>
      {isPrivateView && <Button variant="destructive">Reportar Perdid@</Button>}
      {pet.isLost && (
        <section className={styles.emergencyContact}>
          <h4>Contacto de Emergencia</h4>
          <p>
            Por favor, llama a: <strong>{pet.owner?.phone}</strong>
          </p>
        </section>
      )}
      <section className={styles.basicSection}>
        <h3 className={styles.sectionTitle}>Características</h3>
        {renderDetail("Raza", pet.breed)}
        {renderDetail("Especie", pet.species)}
        {renderDetail("Edad", pet.age ? `${pet.age} años` : "N/A")}
        {renderDetail("Color", pet.color)}
      </section>
      {isPrivateView && (
        <section className={styles.privateSection}>
          <h3 className={styles.sectionTitle}>Información Privada</h3>
          {renderDetail("Veterinari@", pet.vet.name)}
          {renderDetail("")}
          {pet.tag?.uniqueQrId && renderDetail("ID QR", pet.tag.uniqueQrId)}

          {pet.documents && pet.documents.length > 0 && (
            <div className={styles.documentList}>
              <h4>Documentos ({pet.documents.length})</h4>
            </div>
          )}
        </section>
      )}
    </div>
  );
}

export default PetDetails;
