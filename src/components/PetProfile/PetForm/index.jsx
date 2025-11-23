import { useNavigate } from "@tanstack/react-router";
import { useCreatePet } from "../../../data/pets";
import { useState, useRef, useEffect } from "react";
import Button from "../../../components/Button";
import styles from "../PetDetails/styles.module.css";
import { FaTimes, FaCloudUploadAlt } from "react-icons/fa";

function PetForm({ user, qrId }) {
  const navigate = useNavigate();
  const textareaRef = useRef(null);
  const [formData, setFormData] = useState({
    name: "",
    species: "Perro",
    breed: "",
    gender: "",
    color: "",
    age: "",
    description: "",
    emergencyContacts: [],
  });

  const [file, setFile] = useState(null);

  const createPetMutation = useCreatePet();

  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = "auto";
      textareaRef.current.style.height = `${textareaRef.current.scrollHeight}px`;
    }
  }, [formData.description]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
    }
  };

  const handleRemoveImage = () => {
    setFile(null);
  };

  const handleContactChange = (index, field, value) => {
    const updatedContacts = [...formData.emergencyContacts];
    updatedContacts[index] = {
      ...updatedContacts[index],
      [field]: value,
    };
    setFormData((prev) => ({ ...prev, emergencyContacts: updatedContacts }));
  };

  const handleAddContact = () => {
    setFormData((prev) => ({
      ...prev,
      emergencyContacts: [
        ...prev.emergencyContacts,
        { name: "", phone: "", relation: "" },
      ],
    }));
  };

  const handleRemoveContact = (index) => {
    const updatedContacts = formData.emergencyContacts.filter(
      (_, i) => i !== index
    );
    setFormData((prev) => ({ ...prev, emergencyContacts: updatedContacts }));
  };

  const renderEmergencyContacts = () => {
    const contacts = formData.emergencyContacts;
    return (
      <div className={styles.contactsContainer}>
        <h4>Contactos de Emergencia</h4>
        {contacts.map((contact, index) => (
          <div key={index} className={styles.contactCard}>
            <div className={styles.contactEditGrid}>
              <label htmlFor="contactName">Nombre</label>
              <input
                name="contactName"
                placeholder="Carlos"
                value={contact.name}
                onChange={(e) =>
                  handleContactChange(index, "name", e.target.value)
                }
                className={styles.detailInput}
              />
              <label htmlFor="contactPhone">Teléfono</label>
              <input
                name="contactPhone"
                placeholder="5511223344"
                value={contact.phone}
                onChange={(e) =>
                  handleContactChange(index, "phone", e.target.value)
                }
                className={styles.detailInput}
              />
              <label htmlFor="contactRelation">Relación</label>
              <input
                name="contactRelation"
                placeholder="Hermano"
                value={contact.relation}
                onChange={(e) =>
                  handleContactChange(index, "relation", e.target.value)
                }
                className={styles.detailInput}
              />
              <Button
                variant="secondary"
                className={styles.deleteContact}
                onClick={() => handleRemoveContact(index)}
              >
                Remover
              </Button>
            </div>
          </div>
        ))}
        <Button className={styles.contactAction} onClick={handleAddContact}>
          Nuevo
        </Button>
      </div>
    );
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    let photoKey = null;
    if (file) {
      try {
        const imageFormData = new FormData();
        imageFormData.append("image", file);
        const response = await fetch("/api/images", {
          method: "POST",
          body: imageFormData,
        });
        if (!response.ok) {
          throw new Error("Error uploading images");
        }
        photoKey = await response.json();
      } catch (error) {
        console.error("Error uploading image:", error);
        alert("No se pudo subir la imagen. Intentalo de nuevo.");
        return;
      }
    }
    const payload = {
      ...formData,
      age: formData.age ? parseInt(formData.age) : null,
      ownerId: user.id,
      tag: qrId ? { uniqueQrId: qrId } : undefined,
      photoKey: photoKey,
    };

    createPetMutation.mutate(payload, {
      onSuccess: (data) => {
        navigate({ to: "/mascotas/$petId", params: { petId: data.pet.id } });
      },
      onError: (error) => {
        console.error(error.message);
      },
    });
  };
  return (
    <form onSubmit={handleSubmit} className={styles.petForm}>
      {qrId && (
        <p className={styles.tagCard}>
          <strong>✅ Vinculando Taggi:</strong> {qrId}
        </p>
      )}
      <div className={styles.petFormSection}>
        <div className={styles.detailField}>
          <label htmlFor="name" className={styles.label}>
            Nombre:
          </label>
          <input
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
            className={styles.detailInput}
          />
        </div>
        <div className={styles.detailField}>
          <label htmlFor="description" className={styles.label}>
            Descripción:
          </label>
          <textarea
            name="description"
            value={formData.description}
            ref={textareaRef}
            onChange={handleChange}
            required
            className={styles.detailInput}
          />
        </div>
      </div>
      <div className={styles.petFormSection}>
        <legend>Foto de perfil</legend>
        <div className={styles.formGroup}>
          <input
            type="file"
            id="image-upload"
            onChange={handleFileChange}
            accept="image/png, image/jpeg, image/webp, image/avif"
            style={{ display: "none" }}
          />
          {!file ? (
            <label htmlFor="image-upload" className={styles.uploadButton}>
              <FaCloudUploadAlt className={styles.uploadIcon} /> Subir Imagen
            </label>
          ) : (
            <div className={styles.imagePreviewContainer}>
              <p>Subir imagen:</p>
              <span>{file.name}</span>
              <button
                type="button"
                onClick={handleRemoveImage}
                className={styles.deleteButtonSmall}
              >
                <FaTimes />
              </button>
            </div>
          )}
        </div>
      </div>
      <div className={styles.petFormSection}>
        <div className={styles.detailField}>
          <label htmlFor="species" className={styles.label}>
            Especie:
          </label>
          <select
            name="species"
            value={formData.species}
            onChange={handleChange}
            className={styles.detailInput}
          >
            <option value="Perro">Perro</option>
            <option value="Gato">Gato</option>
            <option value="Otro">Otro</option>
          </select>
        </div>
        <div className={styles.detailField}>
          <label htmlFor="breed" className={styles.label}>
            Raza:
          </label>
          <input
            name="breed"
            value={formData.breed}
            onChange={handleChange}
            className={styles.detailInput}
          />
        </div>
        <div className={styles.detailField}>
          <label htmlFor="gender" className={styles.label}>
            Género:
          </label>
          <select
            name="gender"
            value={formData.gender}
            onChange={handleChange}
            className={styles.detailInput}
          >
            <option value="">Seleccionar</option>
            <option value="Macho">Macho</option>
            <option value="Hembra">Hembra</option>
          </select>
        </div>
        <div className={styles.detailField}>
          <label htmlFor="age" className={styles.label}>
            Edad (años):
          </label>
          <input
            name="age"
            value={formData.age}
            onChange={handleChange}
            className={styles.detailInput}
            type="number"
          />
        </div>
        <div className={styles.detailField}>
          <label htmlFor="color" className={styles.label}>
            Color:
          </label>
          <input
            name="color"
            value={formData.color}
            onChange={handleChange}
            className={styles.detailInput}
            type="text"
          />
        </div>
      </div>

      <div>{renderEmergencyContacts()}</div>

      <Button
        disabled={createPetMutation.isPending}
        type="submit"
        variant="primary"
      >
        {createPetMutation.isPending ? "Registrando..." : "Registrar Mascota"}
      </Button>
    </form>
  );
}
export default PetForm;
