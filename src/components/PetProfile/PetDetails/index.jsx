import { useState } from "react";
import styles from "./styles.module.css";
import { FaMars, FaVenus } from "react-icons/fa";
import Button from "../../Button";
import { useReportLost, useUpdatePet } from "../../../data/pets";

function PetDetails({ pet, isOwner }) {
  const [isEditing, setIsEditing] = useState(false);
  const [formFields, setFormFields] = useState({
    description: pet.description || "",
    breed: pet.breed || "",
    age: pet.age || 0,
    color: pet.color || "",
    gender: pet.gender || "",
    ownerContact: pet.ownerContact || pet.owner?.phone || "",
  });
  const isPrivateView = isOwner || pet.vetId;
  const petId = pet.id;

  const { mutate: toggleLostStatus, isPending: isTogglingLost } =
    useReportLost(petId);
  const { mutate: updatePetDetails, isPending: isUpdating } =
    useUpdatePet(petId);

  const handleInputChange = (e) => {
    const { name, value, type } = e.target;
    const newValue = type === "number" ? parseInt(value) || 0 : value;
    setFormFields((prev) => ({ ...prev, [name]: newValue }));
  };

  const handleToggleLost = () => {
    const newLostStatus = !pet.isLost;
    toggleLostStatus(newLostStatus);
  };

  const handleSave = () => {
    const changes = Object.keys(formFields).reduce((acc, key) => {
      const originalValue = pet[key] || (key === "age" ? 0 : "");
      if (
        formFields[key] !== originalValue &&
        formFields[key] !== "" &&
        key !== "ownerContact"
      ) {
        acc[key] = formFields[key];
      }
      return acc;
    }, {});

    if (Object.keys(changes).length > 0) {
      updatePetDetails(changes, {
        onSuccess: () => {
          setIsEditing(false);
        },
      });
    } else {
      setIsEditing(false);
    }
  };

  const renderDetail = (label, value, fieldName) => (
    <div className={styles.detailRow}>
      <span className={styles.detailLabel}>{label}</span>
      {isEditing &&
      fieldName &&
      label !== "ID QR" &&
      label !== "Veterinari@" ? (
        <input
          type={fieldName === "age" ? "number" : "text"}
          name={fieldName}
          value={formFields[fieldName] || (fieldName === "age" ? 0 : "")}
          onChange={handleInputChange}
          className={styles.detailInput}
        />
      ) : (
        <span className={styles.detailValue}>{value}</span>
      )}
    </div>
  );

  const petStateClass = pet.isLost
    ? `${styles.petState} ${styles.isLost}`
    : `${styles.petState} ${styles.isSafe}`;

  const lostButtonText = pet.isLost ? "Encontrad@" : "Reportar Perdid@";

  return (
    <div className={styles.detailsGrid}>
      <div className={styles.petDetailsHeader}>
        {isPrivateView && (
          <Button
            variant={isEditing ? "primary" : "secondary"}
            className={styles.petEditButton}
            onClick={() => (isEditing ? handleSave() : setIsEditing(true))}
            disabled={isTogglingLost || isUpdating}
          >
            {isEditing ? (isUpdating ? "Guardando..." : "Guardar") : "Editar"}
          </Button>
        )}
        <h1>{pet.name}</h1>
        <span className={petStateClass}>
          {pet.isLost ? "Perdid@" : "En Casa"}
        </span>
        {isEditing ? (
          <select
            name="gender"
            value={formFields.gender}
            onChange={handleInputChange}
          >
            <option value="">Género</option>
            <option value="Macho">Macho</option>
            <option value="Hembra">Hembra</option>
          </select>
        ) : (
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
        )}
      </div>
      <section className={styles.petDescription}>
        {isEditing ? (
          <textarea
            name="description"
            value={formFields.description}
            onChange={handleInputChange}
            className={styles.descriptionInput}
          />
        ) : (
          pet.description && (
            <p className={styles.description}>{pet.description}</p>
          )
        )}
      </section>
      {isPrivateView && (
        <Button
          variant={pet.isLost ? "primary" : "destructive"}
          onClick={handleToggleLost}
          disabled={isTogglingLost || isUpdating}
        >
          {isTogglingLost ? "Cambiando Estado..." : lostButtonText}
        </Button>
      )}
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
        {renderDetail("Raza", pet.breed, "breed")}
        {renderDetail("Especie", pet.species, "species")}
        {renderDetail("Edad", pet.age ? `${pet.age} años` : "N/A", "age")}
        {renderDetail("Color", pet.color, "color")}
      </section>
      {isPrivateView && (
        <section className={styles.privateSection}>
          <h3 className={styles.sectionTitle}>Información Privada</h3>
          {renderDetail("Veterinari@", pet.vet.name || "No asignado")}
          {renderDetail(
            "Contacto de Emergencia",
            pet.ownerContact || pet.owner.phone,
            "ownerContact"
          )}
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
