import React, { useState } from 'react';
import '../../src/styles/Boletin.css'; // O ajusta la ruta del CSS si lo renombraste también

function Boletin() {
  const [email, setEmail] = useState('');
  const [mensaje, setMensaje] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email.trim() === '') return;

    // Lógica temporal para mostrar el mensaje de éxito
    setMensaje('¡Gracias por suscribirte!');
    setEmail('');

    // Opcional: Ocultar el mensaje después de 4 segundos
    setTimeout(() => {
      setMensaje('');
    }, 4000);
  };

  return (
    <section className="newsletter-section">
      <div className="newsletter-container">
        <h2 className="newsletter-title">SUSCRÍBETE A NUESTRO BOLETÍN</h2>
        <p className="newsletter-subtitle">
          ¡Suscríbete a nuestro boletín y recibe las últimas novedades sobre nuestros productos y servicios!
        </p>

        <form className="newsletter-form" onSubmit={handleSubmit}>
          <input
            type="email"
            placeholder="Tu correo electrónico"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="newsletter-input"
          />
          <button type="submit" className="newsletter-btn">
            Suscríbete
          </button>
        </form>

        {mensaje && <p className="newsletter-success-message">{mensaje}</p>}
      </div>
    </section>
  );
}

export default Boletin;