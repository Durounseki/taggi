import { useState } from "react";
import { useNavigate } from "@tanstack/react-router";
import Button from "../Button";
import styles from "./styles.module.css";

function AuthForm({ title, fields, action, successRedirect, footerContent }) {
  const navigate = useNavigate();
  const [formData, setFormData] = useState(() => {
    const initialData = {};
    fields.forEach((field) => {
      initialData[field.name] = field.value;
    });
    return initialData;
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    action.mutate(formData, {
      onSuccess: () => {
        navigate({ to: successRedirect });
      },
    });
  };

  return (
    <div className={styles.authContainer}>
      <div className={styles.authCard}>
        <h2 className={styles.authTitle}>{title}</h2>

        <form onSubmit={handleSubmit} className={styles.authForm}>
          {fields.map((field) => (
            <div key={field.name} className={styles.inputGroup}>
              <label htmlFor={field.name} className={styles.label}>
                {field.placeholder}
              </label>
              <input
                id={field.name}
                name={field.name}
                type={field.type}
                placeholder={field.placeholder}
                className={styles.input}
                required={!field.optional}
                value={formData[field.name]}
                onChange={handleChange}
                disabled={action.isPending}
              />
            </div>
          ))}

          {action.isError && (
            <div className={styles.errorMessage}>
              {action.error.message || "Error de conexión. Intenta de nuevo."}
            </div>
          )}

          <Button type="submit" variant="primary" disabled={action.isPending}>
            {action.isPending ? "Procesando..." : action.text}
          </Button>
        </form>

        {footerContent && (
          <div className={styles.footerContent}>{footerContent}</div>
        )}
      </div>
    </div>
  );
}

export default AuthForm;
