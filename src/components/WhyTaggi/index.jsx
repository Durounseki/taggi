import styles from "./styles.module.css";
import { FaQrcode, FaEdit, FaShieldAlt, FaBatteryFull } from "react-icons/fa";

export default function WhyTaggi() {
  const benefits = [
    {
      icon: <FaEdit />,
      title: "Información siempre actual",
      description:
        "¿Te mudaste o cambiaste de número? No compres otra placa. Actualiza tus datos en segundos desde tu perfil.",
    },
    {
      icon: <FaQrcode />,
      title: "Cualquiera puede ayudar",
      description:
        "Sin apps, sin baterías, sin barreras. Quien encuentre a tu mascota solo necesita la cámara de su celular.",
    },
    {
      icon: <FaShieldAlt />,
      title: "Privacidad Controlada",
      description:
        "Tú decides qué datos mostrar. Puedes ocultar tu dirección y dejar solo tu teléfono hasta que sea necesario.",
    },
    {
      icon: <FaBatteryFull />,
      title: "100% Pasivo y Duradero",
      description:
        "Resistente al agua, a mordidas y al sol. No requiere recargas ni mantenimiento nunca.",
    },
  ];

  return (
    <section className={styles.container}>
      <div className={styles.header}>
        <h2>¿Por qué elegir Taggi?</h2>
        <p>Más que una placa, es un sistema de seguridad inteligente.</p>
      </div>

      <div className={styles.grid}>
        {benefits.map((item, index) => (
          <div key={index} className={styles.card}>
            <div className={styles.iconWrapper}>{item.icon}</div>
            <h3>{item.title}</h3>
            <p>{item.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
