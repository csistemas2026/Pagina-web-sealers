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
            {/* Facebook */}
            <a
              href="https://www.facebook.com/CorporacionSealers/"
              target="_blank"
              rel="noopener noreferrer"
              className="social-btn facebook"
              aria-label="Facebook"
            >
              <svg viewBox="0 0 24 24" fill="currentColor">
                <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5z" />
              </svg>
            </a>

            {/* LinkedIn */}
            <a
              href="https://www.linkedin.com/company/corporacionsealers"
              target="_blank"
              rel="noopener noreferrer"
              className="social-btn linkedin"
              aria-label="LinkedIn"
            >
              <svg viewBox="0 0 24 24" fill="currentColor">
                <path d="M6.94 5a2 2 0 1 1-4-.002 2 2 0 0 1 4 .002zM7 8.48H3V21h4V8.48zm6.32 0H9.34V21h3.94v-6.57c0-3.66 4.77-4 4.77 0V21H22v-7.93c0-6.17-7.06-5.94-8.72-2.91l.04-1.68z" />
              </svg>
            </a>

            {/* Instagram */}
            <a
              href="https://www.instagram.com/corporacionsealers/"
              target="_blank"
              rel="noopener noreferrer"
              className="social-btn instagram"
              aria-label="Instagram"
            >
              <svg viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
              </svg>
            </a>

            {/* YouTube */}
            <a
              href="https://www.youtube.com/@Corporacion.Sealers"
              target="_blank"
              rel="noopener noreferrer"
              className="social-btn youtube"
              aria-label="YouTube"
            >
              <svg viewBox="0 0 24 24" fill="currentColor">
                <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
              </svg>
            </a>

            {/* X (Twitter) */}
            <a
              href="https://x.com/SEALERS_PERU"
              target="_blank"
              rel="noopener noreferrer"
              className="social-btn twitter-x"
              aria-label="X"
            >
              <svg viewBox="0 0 24 24" fill="currentColor">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
              </svg>
            </a>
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
              rel="noopener noreferrer" 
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
          <span>
            <a href="https://wa.link/2ho8jw" target="_blank" rel="noopener noreferrer" className="footer-contact-link">
              +51 998 338 030
            </a>
            {' | '}
            <a href="https://wa.link/rklorv" target="_blank" rel="noopener noreferrer" className="footer-contact-link">
              +51 998 338 034
            </a>
          </span>
        </div>
        <div className="contact-item">
          <span className="contact-icon">✉️</span>
          <span>
            <a href="mailto:ventas@sealers.com.pe" className="footer-contact-link">
              ventas@sealers.com.pe
            </a>
            {' | '}
            <a href="mailto:garce@sealers.com.pe" className="footer-contact-link">
              garce@sealers.com.pe
            </a>
          </span>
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