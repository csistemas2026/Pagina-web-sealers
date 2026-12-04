import React from 'react';
import Banner from '../../components/Banner';
import '../../styles/contacto/contacto.css';

const SeccionContacto = () => {
  return (
    <div className="contacto-page-container">
      {/* Banner Superior */}
      <Banner title="Contáctanos" />

      {/* Sección del Formulario e Información */}
      <section className="contacto-section">
        <h2 className="contacto-main-title">
          ¿Tienes alguna consulta? <span>Contáctanos</span>
        </h2>

        <div className="contacto-content-grid">
          {/* Formulario (Izquierda) */}
          <div className="contacto-card-form">
            <form className="contacto-form" onSubmit={(e) => e.preventDefault()}>
              <div className="form-group">
                <label>Nombres y apellidos:</label>
                <input type="text" />
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Email:</label>
                  <input type="email" />
                </div>
                <div className="form-group">
                  <label>Teléfono:</label>
                  <input type="tel" />
                </div>
              </div>

              <div className="form-group">
                <label>Asunto:</label>
                <input type="text" />
              </div>

              <div className="form-group">
                <label>Mensaje:</label>
                <textarea rows="6"></textarea>
              </div>

              <button type="submit" className="btn-enviar">
                Enviar
              </button>
            </form>
          </div>

          {/* Información y Mapa (Derecha) */}
          <div className="contacto-card-info">
            {/* Dirección */}
            <div className="info-item">
              <div className="info-icon-circle">
                <svg viewBox="0 0 24 24" fill="#ffffff">
                  <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
                </svg>
              </div>
              <p>
                <strong>Dirección:</strong>
                <br />
                Calle Rene Descartes Nº 155 Sta. Raquel, Ate - Lima, Perú
              </p>
            </div>

            {/* Teléfono */}
            <div className="info-item">
              <div className="info-icon-circle">
                <svg viewBox="0 0 24 24" fill="#ffffff">
                  <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"/>
                </svg>
              </div>
              <p>
                <strong>Llámanos:</strong>
                <br />
                <a href="tel:+5117138800" className="contacto-link">
                  (01) 713 8800
                </a>
                <br />
                <a
                  href="https://wa.link/4yqngz"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contacto-link"
                >
                  +51 998 338 030
                </a>
                <br />
                <a
                  href="https://wa.link/c1vb7x"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contacto-link"
                >
                  +51 998 338 034
                </a>
              </p>
            </div>

            {/* Email */}
            <div className="info-item">
              <div className="info-icon-circle">
                <svg viewBox="0 0 24 24" fill="#ffffff">
                  <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/>
                </svg>
              </div>
              <p>
                <strong>E-mail:</strong>
                <br />
                <a href="mailto:ventas@sealers.com.pe" className="contacto-link">
                  ventas@sealers.com.pe
                </a>
                <br />
                <a href="mailto:garce@sealers.com.pe" className="contacto-link">
                  garce@sealers.com.pe
                </a>
              </p>
            </div>

            {/* Mapa */}
            <div className="map-placeholder">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3901.7936180220217!2d-76.9524313251228!3d-12.05771638817997!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x9105c6931e327735%3A0x8a5fb4bbfdb0ea5f!2sRene%20Descartes%20155%2C%20Lima%2015012!5e0!3m2!1ses-419!2spe!4v1784132069731!5m2!1ses-419!2spe"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen={true}
                loading="lazy"
                title="Ubicación Corporación Sealers"
              ></iframe>
            </div>
          </div>
        </div>

        {/* Sección Inferior: ¿Cómo llegar? + Botones */}
        <div className="navigation-footer">
          <h3 className="como-llegar-title">¿Cómo llegar?</h3>
          <div className="nav-buttons-group">
            <a
              href="https://maps.google.com/?q=Calle+Rene+Descartes+155+Sta+Raquel+Ate+Lima"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-map-app"
            >
              <svg className="nav-icon" viewBox="0 0 24 24" fill="none" stroke="#ffffff" strokeWidth="2">
                <polygon points="1 6 1 22 8 18 16 22 23 18 23 2 16 6 8 2 1 6"></polygon>
                <line x1="8" y1="2" x2="8" y2="18"></line>
                <line x1="16" y1="6" x2="16" y2="22"></line>
                <path d="M12 8c-1.1 0-2 .9-2 2 0 1.5 2 4 2 4s2-2.5 2-4c0-1.1-.9-2-2-2z" fill="#ffffff"></path>
              </svg>
              <span>Google maps</span>
            </a>

            <a
              href="https://ul.waze.com/ul?from=place.ChIJM4q3zD3HBZERo2XwUy2BFZ4&utm_campaign=default&utm_source=waze_website&utm_medium=lm_share_location"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-map-app"
            >
              <svg className="nav-icon" viewBox="0 0 24 24" fill="#ffffff">
                <path d="M18.603 10.457c0-3.83-3.116-6.946-6.946-6.946-3.83 0-6.946 3.116-6.946 6.946 0 1.347.385 2.604 1.052 3.668l-1.12 2.24 2.456-.614a6.906 6.906 0 0 0 4.558 1.652c3.83 0 6.946-3.116 6.946-6.946zm-9.356 2.316a.913.913 0 1 1 0-1.826.913.913 0 0 1 0 1.826zm4.82 0a.913.913 0 1 1 0-1.826.913.913 0 0 1 0 1.826zm-2.41 2.308a3.14 3.14 0 0 1-2.222-.92.456.456 0 0 1 .645-.645 2.227 2.227 0 0 0 3.154 0 .456.456 0 0 1 .645.645 3.14 3.14 0 0 1-2.222.92z"/>
              </svg>
              <span>Waze</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default SeccionContacto;