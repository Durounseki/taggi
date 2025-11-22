import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useCreatePet } from "../../../data/pets";
import { useState } from "react";
import Button from "../../../components/Button";
import { useAuth } from "../../../data/auth";
import { FaTimes, FaCloudUploadAlt } from "react-icons/fa";
// import styles from "../../../styles/";

export const Route = createFileRoute("/perfil/mascotas/nueva")({
  validateSearch: (search) => {
    return {
      qrId: search.qrId ? String(search.qrId) : undefined,
    };
  },
  component: RouteComponent,
});

function RouteComponent() {
  const { qrId } = Route.useSearch();
  const { user } = useAuth();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    species: "Perro", // Default
    breed: "",
    gender: "",
    color: "",
    age: "",
    description: "",
    emergencyContacts: [],
  });

  const [file, setFile] = useState(null);

  const createPetMutation = useCreatePet();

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
      <div className="contactsContainer">
        <h4>Contactos de Emergencia</h4>
        {contacts.map((contact, index) => (
          <div key={index} className="contactCard">
            <div className="contactEditGrid">
              <label>Nombre</label>
              <input
                placeholder="Carlos"
                value={contact.name}
                onChange={(e) =>
                  handleContactChange(index, "name", e.target.value)
                }
                className="detailInput"
              />
              <label>Teléfono</label>
              <input
                placeholder="5511223344"
                value={contact.phone}
                onChange={(e) =>
                  handleContactChange(index, "phone", e.target.value)
                }
                className="detailInput"
              />
              <label>Relación</label>
              <input
                placeholder="Hermano"
                value={contact.relation}
                onChange={(e) =>
                  handleContactChange(index, "relation", e.target.value)
                }
                className="detailInput"
              />
              <Button
                variant="secondary"
                className="deleteContact"
                onClick={() => handleRemoveContact(index)}
              >
                Remover
              </Button>
            </div>
          </div>
        ))}
        <Button className="contactAction" onClick={handleAddContact}>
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
    <div
      className="container"
      style={{ maxWidth: "600px", margin: "0 auto", padding: "2rem" }}
    >
      <h1>Nueva Mascota</h1>

      {qrId && (
        <div
          style={{
            background: "#f0fff4",
            border: "1px solid #48bb78",
            color: "#2f855a",
            padding: "1rem",
            borderRadius: "8px",
            marginBottom: "2rem",
          }}
        >
          <strong>✅ Vinculando Taggi:</strong> {qrId}
        </div>
      )}

      <form
        onSubmit={handleSubmit}
        style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}
      >
        <div>
          <label className="label">Nombre:</label>
          <input
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
            className="input"
          />
        </div>
        <div>
          <label className="label">Descripción:</label>
          <textarea
            name="description"
            value={formData.description}
            onChange={handleChange}
            required
            className="input"
          />
        </div>
        <legend>Foto de perfil</legend>
        <div className="formGroup">
          <input
            type="file"
            id="image-upload"
            onChange={handleFileChange}
            accept="image/png, image/jpeg, image/webp, image/avif"
            style={{ display: "none" }}
          />
        </div>
        {!file ? (
          <label htmlFor="image-upload" className="button-secondary">
            <FaCloudUploadAlt /> Subir Imagen
          </label>
        ) : (
          <div className="imagePreviewContainer">
            <p>Subir imagen:</p>
            <div className="imagePreviewItem">
              <span>{file.name}</span>
              <button
                type="button"
                onClick={handleRemoveImage}
                className="deleteButtonSmall"
              >
                <FaTimes />
              </button>
            </div>
          </div>
        )}
        <div>
          <div>
            <label className="label">Especie:</label>
            <select
              name="species"
              value={formData.species}
              onChange={handleChange}
              className="input"
            >
              <option value="Perro">Perro</option>
              <option value="Gato">Gato</option>
              <option value="Otro">Otro</option>
            </select>
          </div>
          <div>
            <label className="label">Raza:</label>
            <input
              name="breed"
              value={formData.breed}
              onChange={handleChange}
              className="input"
            />
          </div>
          <div>
            <label className="label">Género:</label>
            <select
              name="gender"
              value={formData.gender}
              onChange={handleChange}
              className="input"
            >
              <option value="">Seleccionar</option>
              <option value="Macho">Macho</option>
              <option value="Hembra">Hembra</option>
            </select>
          </div>
          <div>
            <label className="label">Edad (años):</label>
            <input
              name="age"
              value={formData.age}
              onChange={handleChange}
              className="input"
              type="number"
            />
          </div>
          <div>
            <label className="label">Color:</label>
            <input
              name="color"
              value={formData.color}
              onChange={handleChange}
              className="input"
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
          {createPetMutation.isPending ? "Guardando..." : "Guardar Mascota"}
        </Button>
      </form>
    </div>
  );
}
