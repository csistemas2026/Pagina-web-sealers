import React from 'react';
import { useNavigate } from 'react-router-dom';
import Banner from '../../components/Banner';
import '../../styles/seguridad/seguridadelectronica.css';
import Boletin from '../../components/Boletin.jsx';
import { seguridadElectronica } from '../../data/productosData';

import imgLogistica from '../../assets/images/logistica.jpg';
import imgAlmacen from '../../assets/images/almacen.jpg';
import imgRetail from '../../assets/images/retail.jpg';
import imgBannerPromo from '../../assets/images/banner-promo-seguridad.jpg';

const SeccionSeguridadElectronica = () => {
  const navigate = useNavigate();

  // Obtenemos los productos clave
  const rfidItem = seguridadElectronica.find((item) => item.id === 35);
  const candadoEjemplo = seguridadElectronica.find((item) => item.id === 33);

  return (
    <div className="seguridad-page-container">
      <Banner title="Seguridad electrónica" />

      {/* Tarjetas Principales (Con efecto de ojo rojo al hacer hover) */}
      <section className="seguridad-main-products">
        <div className="seguridad-container">
          <div className="products-grid-2">
            
            {/* Card 1: Candados Electrónicos */}
            <div 
              className="product-card principal-card" 
              onClick={() => navigate('/seguridad/candados-electronicos')}
            >
              <img src={candadoEjemplo?.imggeneral} alt="Candados Electrónicos" />
              <div className="card-overlay-hover">
                <div className="card-eye-icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
                    <circle cx="12" cy="12" r="3"></circle>
                  </svg>
                </div>
                <div className="card-overlay-line"></div>
                <h3>CANDADOS ELECTRÓNICOS</h3>
              </div>
            </div>

            {/* Card 2: Lector RFID */}
            {rfidItem && (
              <div 
                className="product-card principal-card" 
                onClick={() => navigate(rfidItem.path, { state: { producto: rfidItem } })}
              >
                <img src={rfidItem.img} alt={rfidItem.title} />
                <div className="card-overlay-hover">
                  <div className="card-eye-icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
                      <circle cx="12" cy="12" r="3"></circle>
                    </svg>
                  </div>
                  <div className="card-overlay-line"></div>
                  <h3>LECTOR RFID</h3>
                </div>
              </div>
            )}

          </div>
        </div>
      </section>

      {/* Sección de Industrias (Diseño clásico con texto visible) */}
      <section className="seguridad-industrias-section">
        <div className="seguridad-container">
          <h2 className="industrias-title">Soluciones para distintas industrias</h2>
          <div className="red-divider"></div>

          <div className="industrias-grid-3">
            <div className="industria-card">
              <img src={imgLogistica} alt="Logística" />
              <div className="industria-overlay">
                <h4>LOGÍSTICA</h4>
              </div>
            </div>
            <div className="industria-card">
              <img src={imgAlmacen} alt="Almacén" />
              <div className="industria-overlay">
                <h4>ALMACÉN</h4>
              </div>
            </div>
            <div className="industria-card">
              <img src={imgRetail} alt="Retail" />
              <div className="industria-overlay">
                <h4>RETAIL</h4>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Banner Promocional (Fondo limpio y nítido a todo color) */}
      <section 
        className="seguridad-promo-banner" 
        style={{ backgroundImage: `url(${imgBannerPromo})` }}
      >
        <div className="seguridad-container promo-content">
          <div className="promo-text">
            <h2>Tecnología que protege,<br />identifica y controla<br />tu carga.</h2>
          </div>
        </div>
      </section>

      <Boletin/>

    </div>
  );
};

export default SeccionSeguridadElectronica;