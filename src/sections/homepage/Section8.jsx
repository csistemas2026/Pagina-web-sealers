import React from 'react';
import '../../styles/homepage/Section8.css';
import asesoriaImg from '../../assets/images/asesoria.png';

function Section8() {
  return (
    <section className="advisor-section">
      <div className="advisor-master-container">
        
        {/* Encabezado de la sección */}
        <h2 className="advisor-main-title">
          ¿Listo para recibir asesoría <br /> profesional?
        </h2>
        <span className="advisor-title-line"></span>
        <p className="advisor-subtitle">
          Nuestro equipo de especialistas está preparado para asesorarte.
        </p>

        {/* Contenedor de la imagen circular de la asesora y el botón flotante */}
        <div className="advisor-image-wrapper">
          <div className="advisor-circle-bg">
            <img src={asesoriaImg} alt="Asesora de Seguridad" className="advisor-img" />
          </div>

          {/* Enlace de WhatsApp "Estamos listos para ayudarte" */}
          <a 
            href="https://wa.me/51998338030?text=Hola,%20deseo%20recibir%20asesoría%20profesional" 
            className="advisor-float-btn"
            target="_blank"
            rel="noopener noreferrer"
          >
            <div className="advisor-btn-icon">
              <i className="fa-solid fa-comments"></i>
            </div>
            <div className="advisor-btn-text">
              <span>ESTAMOS LISTOS</span>
              <strong>PARA AYUDARTE</strong>
            </div>
          </a>
        </div>

      </div>
    </section>
  );
}

export default Section8;