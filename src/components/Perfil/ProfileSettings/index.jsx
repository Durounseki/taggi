import { useState, useEffect } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import Button from "../../Button";
import styles from "./styles.module.css";

function ProfileSettings({ user }) {
  const queryClient = useQueryClient();
  const [formData, setFormData] = useState({
    name: user.name || "",
    phone: user.phone || "",
  });
  const [isSuccessMessage, setIsSuccessMessage] = useState("");

  useEffect(() => {
    setFormData({
      name: user.name || "",
      phone: user.phone || "",
    });
  }, [user.name, user.phone]);

  const updateProfileMutation = useMutation({
    mutationFn: async (updatedData) => {
      const res = await fetch("/api/users", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(updatedData),
      });

      if (!res.ok) {
        const errorData = await res.json();
        throw new Error(errorData.error || "Fallo al actualizar el perfil.");
      }
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["auth", "currentUser"] });
      setIsSuccessMessage("¡Perfil actualizado con éxito!");
      setTimeout(() => setIsSuccessMessage(""), 3000);
    },
    onError: (error) => {
      setIsSuccessMessage("");
      console.error("Error al actualizar:", error);
    },
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    updateProfileMutation.mutate(formData);
  };

  return (
    <div className={styles.settingsCard}>
      <p className={styles.emailDisplay}>
        Correo Electrónico (No Editable): <strong>{user.email}</strong>
      </p>

      <form onSubmit={handleSubmit} className={styles.profileForm}>
        <div className={styles.inputGroup}>
          <label htmlFor="name" className={styles.label}>
            Nombre Completo
          </label>
          <input
            id="name"
            name="name"
            type="text"
            value={formData.name}
            onChange={handleChange}
            placeholder="Nombre o razón social"
            className={styles.input}
            disabled={updateProfileMutation.isPending}
          />
        </div>

        <div className={styles.inputGroup}>
          <label htmlFor="phone" className={styles.label}>
            Teléfono de Contacto
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            value={formData.phone}
            onChange={handleChange}
            placeholder="Teléfono (ej. para reporte de mascota perdida)"
            className={styles.input}
            disabled={updateProfileMutation.isPending}
          />
        </div>

        {isSuccessMessage && (
          <div className={styles.successMessage}>{isSuccessMessage}</div>
        )}
        {updateProfileMutation.isError && (
          <div className={styles.errorMessage}>
            {updateProfileMutation.error.message}
          </div>
        )}

        <Button
          type="submit"
          variant="primary"
          disabled={updateProfileMutation.isPending}
        >
          {updateProfileMutation.isPending ? "Guardando..." : "Guardar Cambios"}
        </Button>
      </form>

      {user.role === "VET" && user.clinicName && (
        <div className={styles.clinicDetails}>
          <h4>Detalles de la Clínica</h4>
          <p>
            Trabajas en: <strong>{user.clinicName}</strong>
          </p>
        </div>
      )}
    </div>
  );
}

export default ProfileSettings;
