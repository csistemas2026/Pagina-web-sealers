import React from 'react';
import '../styles/Footer.css';
import logoFooter from '../assets/images/footer.png';

function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-container">
        
        {/* COLUMNA 1: LOGO Y DESCRIPCIÓN */}
        <div className="footer-col col-brand">
          <img 
            src={logoFooter} 
            alt="Corporación Sealers S.A." 
            className="footer-logo-img"
          />
          <p className="footer-description">
            Soluciones de seguridad, identificación y trazabilidad para la logística y transporte e industria.
          </p>
        </div>

        {/* COLUMNA 2: MÁS VISITADOS */}
        <div className="footer-col">
          <h3 className="footer-title">MÁS VISITADOS</h3>
          <ul className="footer-links">
            <li><a href="/"><span className="arrow-red">&gt;</span> Inicio</a></li>
            <li><a href="/conocenos"><span className="arrow-red">&gt;</span> Conócenos</a></li>
            <li><a href="/categorias"><span className="arrow-red">&gt;</span> Productos</a></li>
            <li><a href="/seguridad"><span className="arrow-red">&gt;</span> Seguridad Electrónica</a></li>
          </ul>
        </div>

        {/* COLUMNA 3: PUBLICACIONES */}
        <div className="footer-col">
          <h3 className="footer-title">PUBLICACIONES</h3>
          <ul className="footer-links">
            <li><a href="/blog"><span className="arrow-red">&gt;</span> Noticias</a></li>
            <li><a href="/blog/categoria/precintos"><span className="arrow-red">&gt;</span> Precintos</a></li>
            <li><a href="/blog/categoria/exportaciones"><span className="arrow-red">&gt;</span> Exportación</a></li>
            <li><a href="/sostenibilidad"><span className="arrow-red">&gt;</span> Sostenibilidad</a></li>
          </ul>
        </div>

        {/* COLUMNA 4: SÍGUENOS Y REDES */}
        <div className="footer-col">
          <h3 className="footer-title">SÍGUENOS</h3>
          <p className="siguenos-text">
            Entérate de nuestras últimas novedades, lanzamientos y soluciones para tu empresa.
          </p>
          <div className="social-icons">
            <a href="https://facebook.com" target="_blank" rel="noreferrer" className="social-btn facebook">f</a>
            <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="social-btn linkedin">in</a>
            <a href="https://instagram.com" target="_blank" rel="noreferrer" className="social-btn instagram">📸</a>
            <a href="https://youtube.com" target="_blank" rel="noreferrer" className="social-btn youtube">▶</a>
            <a href="https://x.com" target="_blank" rel="noreferrer" className="social-btn twitter-x">X</a>
          </div>
        </div>

        {/* COLUMNA 5: LIBRO DE RECLAMACIONES (Con línea vertical a la izquierda) */}
        <div className="footer-col col-reclamaciones">
          <h3 className="footer-title">LIBRO DE RECLAMACIONES</h3>
          <div className="reclamaciones-content">
            <svg className="book-icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M12 21V5m0 16a8 8 0 01-8-8V4a1 1 0 011-1h6.5A1.5 1.5 0 0113 4.5V21m-1 0a8 8 0 008-8V4a1 1 0 00-1-1H13.5A1.5 1.5 0 0012 4.5" />
            </svg>
            <a 
      href="https://forms.gle/Df2K6U5PmZmZsXpE6" 
      target="_blank" 
      rel="noreferrer" 
      className="btn-libro"
    >
      Ir al libro <span className="btn-arrow">➔</span>
    </a>
          </div>
        </div>

      </div>

      {/* LÍNEA DIVISORIA SUPERIOR PARA LA BARRA DE CONTACTO */}
      <div className="footer-contact-divider"></div>

      {/* BARRA INFERIOR DE CONTACTOS (Teléfonos, Correos, Dirección) */}
      <div className="footer-bottom-contacts">
        <div className="contact-item">
          <span className="contact-icon">📞</span>
          <span>+51 998 338 030 | +51 998 338 034</span>
        </div>
        <div className="contact-item">
          <span className="contact-icon">✉️</span>
          <span>ventas@sealers.com.pe | garce@sealers.com.pe</span>
        </div>
        <div className="contact-item">
          <span className="contact-icon">📍</span>
          <span>Calle Rene Descartes Nº 155 Sta. Raquel, Ate - Lima, Perú</span>
        </div>
      </div>

      {/* COPYRIGHT */}
      <div className="footer-copyright">
        <p>CORPORACIÓN SEALERS© 2026 - Todos los derechos reservados.</p>
      </div>
    </footer>
  );
}

export default Footer;