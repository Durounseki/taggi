import { useState, useEffect, useRef } from "react";
import styles from "./styles.module.css";
import {
  FaMars,
  FaVenus,
  FaPen,
  FaSave,
  FaTimes,
  FaBan,
  FaPlus,
  FaTrash,
} from "react-icons/fa";
import Button from "../../Button";
import { useReportLost, useUpdatePet } from "../../../data/pets";

function PetDetails({ pet, isOwner }) {
  const [isEditing, setIsEditing] = useState(false);
  const [formFields, setFormFields] = useState({
    name: pet.name || "",
    description: pet.description || "",
    species: pet.species || "",
    breed: pet.breed || "",
    age: pet.age || 0,
    color: pet.color || "",
    gender: pet.gender || "",
    emergencyContacts: pet.emergencyContacts || [],
  });
  const labels = {
    name: "Nombre",
    description: "Descripción",
    species: "Especie",
    breed: "Raza",
    age: "Edad",
    color: "Color",
    gender: "Género",
  };
  const isPrivateView = isOwner || pet.vetId;
  const petId = pet.id;
  const textareaRef = useRef(null);

  const { mutate: toggleLostStatus, isPending: isTogglingLost } =
    useReportLost(petId);
  const { mutate: updatePetDetails, isPending: isUpdating } =
    useUpdatePet(petId);

  useEffect(() => {
    if (isEditing && textareaRef.current) {
      textareaRef.current.style.height = "auto";
      textareaRef.current.style.height = `${textareaRef.current.scrollHeight}px`;
    }
  }, [formFields.description, isEditing]);

  const handleInputChange = (e) => {
    const { name, value, type } = e.target;
    const newValue = type === "number" ? parseInt(value) || 0 : value;
    setFormFields((prev) => ({ ...prev, [name]: newValue }));
  };

  const handleContactChange = (index, field, value) => {
    const updatedContacts = [...formFields.emergencyContacts];
    updatedContacts[index] = {
      ...updatedContacts[index],
      [field]: value,
    };
    setFormFields((prev) => ({ ...prev, emergencyContacts: updatedContacts }));
  };

  const handleAddContact = () => {
    setFormFields((prev) => ({
      ...prev,
      emergencyContacts: [
        ...prev.emergencyContacts,
        { name: "", phone: "", relation: "" },
      ],
    }));
  };

  const handleRemoveContact = (index) => {
    const updatedContacts = formFields.emergencyContacts.filter(
      (_, i) => i !== index
    );
    setFormFields((prev) => ({ ...prev, emergencyContacts: updatedContacts }));
  };

  const handleToggleLost = () => {
    const newLostStatus = !pet.isLost;
    toggleLostStatus(newLostStatus);
  };

  const originalContactsStr = JSON.stringify(pet.emergencyContacts || []);
  const currentContactsStr = JSON.stringify(formFields.emergencyContacts);

  const changes = Object.keys(formFields).reduce((acc, key) => {
    const originalValue = pet[key] || (key === "age" ? 0 : "");

    if (key === "emergencyContacts") {
      if (originalContactsStr !== currentContactsStr) {
        const validContacts = formFields.emergencyContacts.filter(
          (c) => c.name && c.phone
        );
        acc[key] = validContacts;
      }
    } else if (formFields[key] !== originalValue && formFields[key] !== "") {
      acc[key] = formFields[key];
    }
    return acc;
  }, {});

  const hasChanges = Object.keys(changes).length > 0;

  const handleSave = () => {
    if (hasChanges) {
      updatePetDetails(changes, {
        onSuccess: () => {
          setIsEditing(false);
        },
      });
    } else {
      setIsEditing(false);
    }
  };

  const handleCancel = () => {
    setFormFields({
      name: pet.name || "",
      description: pet.description || "",
      species: pet.species || "",
      breed: pet.breed || "",
      age: pet.age || 0,
      color: pet.color || "",
      gender: pet.gender || "",
      emergencyContacts: pet.emergencyContacts || [],
    });
    setIsEditing(false);
  };

  const renderDetail = (label, value, fieldName) => (
    <div className={styles.detailRow}>
      <span className={styles.detailLabel}>{label}</span>
      {isEditing &&
      fieldName &&
      label !== "ID QR" &&
      label !== "Veterinari@" ? (
        <div className={styles.detailField}>
          <label htmlFor={fieldName}>{labels[fieldName]}:</label>
          <input
            type={fieldName === "age" ? "number" : "text"}
            name={fieldName}
            value={formFields[fieldName] || (fieldName === "age" ? 0 : "")}
            onChange={handleInputChange}
            className={styles.detailInput}
          />
        </div>
      ) : (
        <span className={styles.detailValue}>{value}</span>
      )}
    </div>
  );

  const renderEmergencyContacts = () => {
    const contacts = isEditing
      ? formFields.emergencyContacts
      : pet.emergencyContacts || [];
    if (!isEditing && (!contacts || contacts.length === 0)) {
      return (
        <div className={styles.detailRow}>
          <span className={styles.detailLabel}>Contacto de Emergencia</span>
          <span className={styles.detailValue}>
            {pet.owner?.phone || "No asignado"}
          </span>
        </div>
      );
    }
    return (
      <div className={styles.contactsContainer}>
        <h4>Contactos de Emergencia</h4>
        {contacts.map((contact, index) => (
          <div key={index} className={styles.contactCard}>
            {isEditing ? (
              <div className={styles.contactEditGrid}>
                <input
                  placeholder="Nombre"
                  value={contact.name}
                  onChange={(e) =>
                    handleContactChange(index, "name", e.target.value)
                  }
                  className={styles.detailInput}
                />
                <input
                  placeholder="Teléfono"
                  value={contact.phone}
                  onChange={(e) =>
                    handleContactChange(index, "phone", e.target.value)
                  }
                  className={styles.detailInput}
                />
                <input
                  placeholder="Relación (ej. Hermano)"
                  value={contact.relation}
                  onChange={(e) =>
                    handleContactChange(index, "relation", e.target.value)
                  }
                  className={styles.detailInput}
                />
                <Button
                  className={styles.deleteContact}
                  onClick={() => handleRemoveContact(index)}
                  title="Eliminar"
                >
                  <FaTrash />
                </Button>
              </div>
            ) : (
              <div className={styles.emergencyContact}>
                <span className={styles.contactThumbnail}>
                  {contact.name.charAt(0).toUpperCase()}
                </span>
                <div className={styles.contactDetails}>
                  {contact.relation && (
                    <p className={styles.relation}>
                      {contact.relation.charAt(0) + contact.relation.slice(1)}
                    </p>
                  )}
                  <p className={styles.phone}>{contact.phone}</p>
                </div>
              </div>
            )}
          </div>
        ))}
        {isEditing && (
          <Button
            className={styles.contactAction}
            onClick={handleAddContact}
            title="Agregar contacto"
            type="button"
          >
            <FaPlus />
          </Button>
        )}
      </div>
    );
  };

  const petStateClass = pet.isLost
    ? `${styles.petState} ${styles.isLost}`
    : `${styles.petState} ${styles.isSafe}`;

  const lostButtonText = pet.isLost ? "Encontrad@" : "Reportar Perdid@";

  const petActionsClass = isEditing
    ? `${styles.petActions} ${styles.sticky}`
    : `${styles.petActions} ${styles.fixed}`;

  return (
    <div className={styles.detailsGrid}>
      <div className={petActionsClass}>
        {isPrivateView && (
          <>
            {isEditing && (
              <>
                <div className={styles.desktop}>
                  <Button
                    className={styles.petAction}
                    variant="secondary"
                    onClick={handleCancel}
                  >
                    Cancelar
                  </Button>
                </div>
                <div className={styles.mobile}>
                  <Button
                    className={styles.petAction}
                    variant="secondary"
                    onClick={handleCancel}
                  >
                    <FaBan />
                  </Button>
                </div>
              </>
            )}
            <div className={styles.desktop}>
              <Button
                variant={isEditing ? "primary" : "secondary"}
                className={styles.petAction + " " + styles.desktop}
                onClick={() => (isEditing ? handleSave() : setIsEditing(true))}
                disabled={isTogglingLost || isUpdating}
              >
                {isEditing
                  ? isUpdating
                    ? "Guardando..."
                    : hasChanges
                      ? "Guardar"
                      : "Cerrar"
                  : "Editar"}
              </Button>
            </div>
            <div className={styles.mobile}>
              <Button
                variant={isEditing ? "primary" : "secondary"}
                onClick={() => (isEditing ? handleSave() : setIsEditing(true))}
                className={styles.petAction}
                disabled={isTogglingLost || isUpdating}
              >
                {isEditing ? hasChanges ? <FaSave /> : <FaTimes /> : <FaPen />}
              </Button>
            </div>
          </>
        )}
      </div>
      <div className={styles.petDetailsHeader}>
        {isEditing ? (
          <div className={styles.detailField}>
            <label htmlFor="name">Nombre:</label>
            <input
              name="name"
              value={formFields.name}
              onChange={handleInputChange}
              className={styles.detailInput}
            />
          </div>
        ) : (
          <h1>{pet.name}</h1>
        )}
        <span className={petStateClass}>
          {pet.isLost ? "Perdid@" : "En Casa"}
        </span>
        {isEditing ? (
          <div className={styles.detailField}>
            <label htmlFor="gender">Género:</label>
            <select
              name="gender"
              value={formFields.gender}
              onChange={handleInputChange}
              className={styles.detailInput}
            >
              <option value="">Género</option>
              <option value="Macho">Macho</option>
              <option value="Hembra">Hembra</option>
            </select>
          </div>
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
          <div className={styles.detailField}>
            <label htmlFor="description">Descripción:</label>
            <textarea
              name="description"
              value={formFields.description}
              onChange={handleInputChange}
              className={styles.descriptionInput}
              ref={textareaRef}
            />
          </div>
        ) : (
          pet.description && (
            <p className={styles.description}>{pet.description}</p>
          )
        )}
      </section>
      {pet.isLost && (
        <section className={styles.emergencyContacts}>
          <h4>¿Encontraste a mi mascota?</h4>
          <p>Por favor llama a uno de estos números</p>
          {pet.emergencyContacts && pet.emergencyContacts.length > 0 ? (
            pet.emergencyContacts.map((c) => (
              <div key={c.id} className={styles.emergencyContact}>
                <span className={styles.contactThumbnail}>
                  {c.name.charAt(0).toUpperCase()}
                </span>
                : <strong>{c.phone}</strong>
              </div>
            ))
          ) : (
            <p>
              Por favor, llama a: <strong>{pet.owner?.phone}</strong>
            </p>
          )}
        </section>
      )}
      {isPrivateView && (
        <Button
          variant={pet.isLost ? "primary" : "destructive"}
          onClick={handleToggleLost}
          disabled={isTogglingLost || isUpdating}
        >
          {isTogglingLost ? "Cambiando Estado..." : lostButtonText}
        </Button>
      )}
      <section className={styles.basicSection}>
        <h3 className={styles.sectionTitle}>Características</h3>
        {renderDetail(labels["breed"], pet.breed, "breed")}
        {renderDetail(labels["species"], pet.species, "species")}
        {renderDetail(
          labels["age"],
          pet.age ? `${pet.age} años` : "N/A",
          "age"
        )}
        {renderDetail(labels["color"], pet.color, "color")}
      </section>
      {isPrivateView && (
        <section className={styles.privateSection}>
          <h3 className={styles.sectionTitle}>Información Privada</h3>
          {renderDetail("Veterinari@", pet.vet.name || "No asignado")}
          {renderEmergencyContacts()}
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
