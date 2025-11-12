function GeneralError({ error }) {
  console.error("Error en componente:", error);

  return (
    <main>
      <h2>Ha Ocurrido un Error</h2>
      <p>Lo sentimos, algo salió mal. Por favor, intenta de nuevo más tarde.</p>
    </main>
  );
}

export default GeneralError;
