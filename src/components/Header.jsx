import React, { useState, useEffect } from 'react';
import '../styles/Header.css';
import logoheader from '../assets/images/logoheader.gif';
import { Link } from 'react-router-dom';

function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 80) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`site-header ${isScrolled ? 'scrolled' : ''}`}>
      <div className="header-container">
        
        {/* LADO IZQUIERDO: Logo */}
        <div className="logo-box">
          <Link to="/">
            <img src={logoheader} alt="Corporación Sealers S.A." className="site-logo"/>
          </Link>
        </div>

        {/* BOTÓN HAMBURGUESA: Móvil */}
        <button className="menu-toggle" onClick={() => setIsOpen(!isOpen)}>
          ☰
        </button>

        {/* LADO DERECHO: Contenido de info y navegación */}
        <div className={`header-right-content ${isOpen ? 'active' : ''}`}>
          
          <div className="top-info-bar">
            <div className="info-left">
              <div className="info-item">
                <i className="fa-solid fa-shield-halved header-red-icon"></i>
                <span>Certificaciones Internacionales</span>
              </div>
              <div className="info-item">
                <i className="fa-solid fa-earth-americas header-red-icon"></i>
                <span>Exportación a más de 20 Países</span>
              </div>
            </div>
            
            <div className="info-right">
              <div className="info-item">
                <i className="fa-solid fa-phone header-red-icon"></i>
                <a href="tel:017138800" className="top-link">01 713-8800</a>
              </div>
              <div className="info-item">
                <i className="fa-solid fa-envelope header-red-icon"></i>
                <a href="mailto:venta@sealers.com.pe" className="top-link">venta@sealers.com.pe</a>
              </div>
              <div className="info-lang">             
                <img src="https://flagcdn.com/w40/es.png" alt="España" className="flag-icon" />
              </div>
            </div>
          </div>

          <nav className="navigation-menu">
            <Link to="/conocenos" onClick={() => setIsOpen(false)}>CONÓCENOS</Link>

            {/* MENÚ DESPLEGABLE DE PRODUCTOS */}
            <div className="nav-dropdown-wrapper">
              <Link to="/categorias" onClick={() => setIsOpen(false)}>PRODUCTOS</Link>

              {/* NIVEL 1 */}
              <ul className="dropdown-level-1">
                <li className="has-submenu">
                  <a href="/productos/alta-seguridad">PRECINTOS DE ALTA SEGURIDAD (H)</a>
                  {/* NIVEL 2 */}
                  <ul className="dropdown-level-2">
                    <li><a href="#metalico-flexible-h">METÁLICO FLEXIBLE</a></li>
                    <li><a href="#metalico-rigido-h">METÁLICO RÍGIDO</a></li>
                  </ul>
                </li>

                <li className="has-submenu">
                  <a href="/productos/seguridad">PRECINTOS DE SEGURIDAD (S)</a>
                  {/* NIVEL 2 */}
                  <ul className="dropdown-level-2">
                    <li><a href="#metalico-flexible-s">METÁLICO FLEXIBLE</a></li>
                  </ul>
                </li>

                <li className="has-submenu">
                  <a href="/productos/indicativos">PRECINTOS INDICATIVOS (I)</a>
                  {/* NIVEL 2 */}
                  <ul className="dropdown-level-2">
                    <li><a href="#plastico-ajustable">PLÁSTICO AJUSTABLE</a></li>
                    <li><a href="#plastico-fijo">PLÁSTICO FIJO</a></li>
                    <li><a href="#tipo-flecha">TIPO FLECHA</a></li>
                  </ul>
                </li>

                <li><a href="/productos/especiales">PRECINTOS ESPECIALES</a></li>
                <li><a href="/productos/especializados">KITS ESPECIALIZADOS</a></li>
                <li><a href="/productos/big-bag">BOLSAS BIG BAG</a></li>
              </ul>
            </div>

            {/* MENÚ DESPLEGABLE DE SEGURIDAD ELECTRÓNICA */}
            <div className="nav-dropdown-wrapper">
              <Link to="/seguridad" onClick={() => setIsOpen(false)}>SEGURIDAD ELECTRÓNICA</Link>

              {/* NIVEL 1 SEGURIDAD ELECTRÓNICA */}
              <ul className="dropdown-level-1">
                <li>
                  <Link to="/seguridad/candados-electronicos" onClick={() => setIsOpen(false)}>CANDADOS ELECTRÓNICOS</Link>
                </li>
                <li>
                  <Link to="/subproductos/prodetalles/34" onClick={() => setIsOpen(false)}>LECTOR RFID</Link>
                </li>
              </ul>
            </div>

            <Link to="/sostenibilidad" onClick={() => setIsOpen(false)}>SOSTENIBILIDAD</Link>

            {/* MENÚ DESPLEGABLE DE BLOG */}
            <div className="nav-dropdown-wrapper">
              <Link to="/blog" onClick={() => setIsOpen(false)}>BLOG</Link>

              {/* NIVEL 1 BLOG */}
              <ul className="dropdown-level-1">
                <li>
                  <Link to="/blog/categoria/noticias" onClick={() => setIsOpen(false)}>NOTICIAS</Link>
                </li>
                <li>
                  <Link to="/blog/categoria/exportaciones" onClick={() => setIsOpen(false)}>EXPORTACIONES</Link>
                </li>          
                <li>
                  <a href="#" onClick={(e) => { e.preventDefault(); setIsOpen(false); }}>TRANSPORTE</a>
                </li>
                <li>
                  <Link to="/blog/categoria/precintos" onClick={() => setIsOpen(false)}>PRECINTOS</Link>
                </li>  
                <li>
                  <a href="#" onClick={(e) => { e.preventDefault(); setIsOpen(false); }}>ALMACENAMIENTO</a>
                </li>
                <li>
                  <a href="#" onClick={(e) => { e.preventDefault(); setIsOpen(false); }}>SOSTENIBILIDAD</a>
                </li>
                <li>
                  <a href="#" onClick={(e) => { e.preventDefault(); setIsOpen(false); }}>SEGURIDAD SATELITAL</a>
                </li>
              </ul>
            </div>

            <Link to="/contacto" onClick={() => setIsOpen(false)}>CONTACTO</Link>
          </nav>

        </div>
      </div>
    </header>
  );
}

export default Header;