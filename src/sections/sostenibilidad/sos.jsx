import React from 'react';
import '../../styles/sostenibilidad/sos.css';

// Tus imágenes importadas
import imgHeroBanner from '../../assets/images/sostenibilidad-hero.jpg';
import imgPlaneta from '../../assets/images/planeta.jpg';
import imgReutiliza1 from '../../assets/images/reutiliza-1.jpg';
import imgReutiliza2 from '../../assets/images/reutiliza-2.jpg';
import imgReutiliza3 from '../../assets/images/reutiliza-3.jpg';
import imgMascota from '../../assets/images/collar-mascota.jpg';
import imgTags from '../../assets/images/tags.jpg';
import imgVarita from '../../assets/images/varita.jpg';
import imgHuellaLogo from '../../assets/images/huella-logo.jpg';
import imgIniciativas from '../../assets/images/iniciativas-fondo.jpg';

export default function Sos() {
  return (
    <div className="sos-page-container">
      {/* 1. Banner Superior Personalizado */}
      <section className="sos-hero-banner">
        <div className="sos-hero-bg">
          <img src={imgHeroBanner} alt="Sostenibilidad Hero" />
        </div>
        <div className="sos-hero-overlay"></div>
        <div className="sos-container sos-hero-content">
          <div className="sos-hero-text">
            <h1>Damos una nueva vida a<br />los materiales reciclados</h1>
            <div className="sos-hero-divider"></div>
          </div>
        </div>
      </section>

      {/* 2. Sección Principal: Más que seguridad, también cuidamos el planeta */}
      <section className="sos-main-section">
        <div className="sos-container">
          <div className="sos-main-grid">
            <div className="sos-image-box">
              <img src={imgPlaneta} alt="Cuidamos el planeta" className="sos-planeta-img" />
            </div>
            <div className="sos-content-box">
              <span className="sos-subtitle-line">NUESTRA APUESTA POR UN FUTURO MEJOR</span>
              <h2>Más que seguridad, también cuidamos el planeta</h2>
              <p>
                Creemos que cuidar también es una forma de proteger. Por eso, reutilizamos y aprovechamos materiales para reducir nuestro impacto ambiental y darles una nueva vida, transformándolos en productos que aportan valor y contribuyen a un futuro más sostenible.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Sección: Reutilizamos, transformamos y creamos */}
      <section className="sos-reutilizamos-section">
        <div className="sos-container">
          <div className="sos-section-title-center">
            <h2>Reutilizamos, transformamos y creamos</h2>
          </div>
          <div className="sos-cards-3-grid">
            <div className="sos-card-item">
              <div className="sos-card-img-box">
                <img src={imgReutiliza1} alt="Recuperamos materiales" />
              </div>
              <p>Recuperamos materiales para darles un nuevo propósito.</p>
            </div>
            <div className="sos-card-item">
              <div className="sos-card-img-box">
                <img src={imgReutiliza2} alt="Convertimos material" />
              </div>
              <p>Convertimos el material recuperado en nuevos productos.</p>
            </div>
            <div className="sos-card-item">
              <div className="sos-card-img-box">
                <img src={imgReutiliza3} alt="Economía circular" />
              </div>
              <p>Impulsamos una economía circular que beneficia a todos.</p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Sección: Huella Viva */}
      <section className="sos-huella-section">
        <div className="sos-container">
          <div className="sos-huella-header">
            <div className="huella-title-container">
              <h2 className="huella-title">Huella Viva</h2>
              <div className="red-divider"></div>
            </div>
            <p>
              Es una iniciativa de <strong>Corporación Sealers</strong> que nace con el propósito de dar una nueva oportunidad a materiales recuperados. A través de la creatividad, la innovación y el aprovechamiento responsable de los recursos, desarrollamos soluciones útiles y funcionales que generan valor y contribuyen a un futuro más sostenible.
            </p>
          </div>

          <div className="sos-huella-grid-4">
            <div className="huella-item-card">
              <div className="huella-img-box">
                <img src={imgMascota} alt="Collar para mascota" />
              </div>
              <div className="huella-label">COLLAR PARA MASCOTA</div>
            </div>

            <div className="huella-item-card">
              <div className="huella-img-box">
                <img src={imgTags} alt="Tags de identificación" />
              </div>
              <div className="huella-label">TAGS DE IDENTIFICACIÓN</div>
            </div>

            <div className="huella-item-card">
              <div className="huella-img-box">
                <img src={imgVarita} alt="Varita de gato" />
              </div>
              <div className="huella-label">VARITA DE GATO</div>
            </div>

            {/* Card 4: Huella Viva Unificado sin etiqueta separada */}
            <div className="huella-item-card huella-logo-card">
              <div className="huella-full-box">
                <img src={imgHuellaLogo} alt="Huella Viva Logo" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Banner Inferior */}
      <section className="sos-footer-banner">
        <div className="sos-banner-bg">
          <img src={imgIniciativas} alt="Fondo iniciativas" />
        </div>
        <div className="sos-container sos-banner-content-wrapper">
          <div className="sos-banner-content">
            <div className="banner-subtitle-wrapper">
              <span className="banner-subtitle">JUNTOS, CREAMOS UN FUTURO MEJOR</span>
              <div className="banner-red-line"></div>
            </div>

            <h2>Conoce nuestras iniciativas</h2>

            <a
              href="https://linktr.ee/Huellaviva.pe"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-ver-propuesta"
            >
              Ver proyecto <span>&gt;</span>
            </a>

            <div className="banner-social-footer">
              <span>Encuéntranos como <strong>HuellaViva.pe</strong></span>
              <div className="social-icons">
                <a
                  href="https://www.tiktok.com/@huellaviva.pe"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-circle tiktok"
                  aria-label="TikTok Huella Viva"
                >
                  <svg viewBox="0 0 24 24" fill="currentColor">
                    <path d="M19.589 6.686a4.793 4.793 0 0 1-3.77-4.245V2h-3.445v13.672a2.896 2.896 0 1 1-2.896-2.896c.143 0 .283.011.42.032V9.311a6.338 6.338 0 1 0 5.921 6.311V9.453a8.188 8.188 0 0 0 4.77 1.519V7.527a4.832 4.832 0 0 1-1.000-.841z"/>
                  </svg>
                </a>
                <a
                  href="https://www.instagram.com/huellavivaperu/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-circle instagram"
                  aria-label="Instagram Huella Viva"
                >
                  <svg viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                  </svg>
                </a>
                <a
                  href="https://www.facebook.com/HuellaViva"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-circle facebook"
                  aria-label="Facebook Huella Viva"
                >
                  <svg viewBox="0 0 24 24" fill="currentColor">
                    <path d="M22.675 0h-21.35c-.732 0-1.325.593-1.325 1.325v21.351c0 .731.593 1.324 1.325 1.324h11.495v-9.294h-3.128v-3.622h3.128v-2.671c0-3.1 1.893-4.788 4.659-4.788 1.325 0 2.463.099 2.795.143v3.24l-1.918.001c-1.504 0-1.795.715-1.795 1.763v2.313h3.587l-.467 3.622h-3.12v9.293h6.116c.73 0 1.323-.593 1.323-1.325v-21.35c0-.732-.593-1.325-1.325-1.325z"/>
                  </svg>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
