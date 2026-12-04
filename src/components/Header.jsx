import React, { useState, useEffect } from 'react';
import '../styles/Header.css';
import logoheader from '../assets/images/logoheader.gif';
import { Link } from 'react-router-dom';

function getCookie(name) {
  const match = document.cookie.match(new RegExp('(^| )' + name + '=([^;]+)'));
  return match ? decodeURIComponent(match[2]) : null;
}

function getInitialLang() {
  const googtrans = getCookie('googtrans');
  if (googtrans && googtrans.endsWith('/en')) {
    return 'en';
  }
  return 'es';
}

function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [lang, setLang] = useState(getInitialLang);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 80) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }

      // En vista móvil, cierra el menú desplegable al hacer scroll para no tapar la pantalla
      if (window.innerWidth <= 992 && window.scrollY > 20) {
        setIsOpen(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const setGoogleTranslateCookie = (targetLang) => {
    const hostname = window.location.hostname;
    const isIpOrLocalhost =
      hostname === 'localhost' || /^\d{1,3}(\.\d{1,3}){3}$/.test(hostname);

    if (targetLang === 'es') {
      document.cookie = 'googtrans=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;';
      if (!isIpOrLocalhost) {
        document.cookie = `googtrans=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/; domain=${hostname};`;
        const parts = hostname.split('.');
        if (parts.length > 2) {
          const rootDomain = '.' + parts.slice(-2).join('.');
          document.cookie = `googtrans=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/; domain=${rootDomain};`;
        }
      }
    } else {
      const cookieValue = '/es/en';
      document.cookie = `googtrans=${cookieValue}; path=/`;
      if (!isIpOrLocalhost) {
        document.cookie = `googtrans=${cookieValue}; path=/; domain=${hostname}`;
      }
    }
  };

  const handleToggleLang = () => {
    const nextLang = lang === 'es' ? 'en' : 'es';
    setLang(nextLang);
    setGoogleTranslateCookie(nextLang);

    if (nextLang === 'es') {
      window.location.reload();
      return;
    }

    const selectEl = document.querySelector('.goog-te-combo');
    if (selectEl) {
      selectEl.value = 'en';
      selectEl.dispatchEvent(new Event('change', { bubbles: true }));
    } else {
      window.location.reload();
    }
  };

  return (
    <header className={`site-header ${isScrolled ? 'scrolled' : ''}`}>
      <div className="header-container">

        {/* LADO IZQUIERDO: Logo */}
        <div className="logo-box">
          <Link to="/">
            <img src={logoheader} alt="Corporación Sealers S.A." className="site-logo" />
          </Link>
        </div>

        {/* BOTÓN HAMBURGUESA: Móvil */}
        <button
          type="button"
          className="menu-toggle"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Abrir o cerrar menú"
        >
          ☰
        </button>

        {/* ACCIONES RÁPIDAS MÓVIL (Cambio de idioma en la barra de 60px) */}
        <div className="mobile-header-actions">
          <button
            type="button"
            className="mobile-lang-btn"
            onClick={handleToggleLang}
            title={lang === 'es' ? 'Switch to English' : 'Cambiar a Español'}
            aria-label={lang === 'es' ? 'Switch to English' : 'Cambiar a Español'}
          >
            <img
              src={lang === 'es' ? 'https://flagcdn.com/w40/es.png' : 'https://flagcdn.com/w40/us.png'}
              alt={lang === 'es' ? 'Español' : 'English'}
              className="flag-icon"
            />
            <span>{lang === 'es' ? 'ES' : 'EN'}</span>
          </button>
        </div>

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
              <div
                className="info-lang"
                onClick={handleToggleLang}
                style={{ cursor: 'pointer' }}
                title={lang === 'es' ? 'Switch to English' : 'Cambiar a Español'}
              >
                <img
                  src={lang === 'es' ? 'https://flagcdn.com/w40/es.png' : 'https://flagcdn.com/w40/us.png'}
                  alt={lang === 'es' ? 'Español' : 'English'}
                  className="flag-icon"
                />
              </div>
            </div>
          </div>

          <nav className="navigation-menu">
            {/* Botón/enlace para volver al Home en vista responsiva */}
            <Link
              to="/"
              className="mobile-home-link"
              onClick={() => setIsOpen(false)}
            >
              INICIO
            </Link>

            <Link to="/conocenos" onClick={() => setIsOpen(false)}>CONÓCENOS</Link>

            {/* MENÚ DESPLEGABLE DE PRODUCTOS */}
            <div className="nav-dropdown-wrapper">
              <Link to="/categorias" onClick={() => setIsOpen(false)}>PRODUCTOS</Link>

              {/* NIVEL 1 */}
              <ul className="dropdown-level-1">
                <li className="has-submenu">
                  <Link to="/productos/alta-seguridad" onClick={() => setIsOpen(false)}>
                    PRECINTOS DE ALTA SEGURIDAD (H)
                  </Link>
                  {/* NIVEL 2 */}
                  <ul className="dropdown-level-2">
                    <li>
                      <Link
                        to="/productos/alta-seguridad?grupo=metalico-flexible"
                        onClick={() => setIsOpen(false)}
                      >
                        METÁLICO FLEXIBLE
                      </Link>
                    </li>
                    <li>
                      <Link
                        to="/productos/alta-seguridad?grupo=metalico-fijo"
                        onClick={() => setIsOpen(false)}
                      >
                        METÁLICO RÍGIDO
                      </Link>
                    </li>
                  </ul>
                </li>

                <li className="has-submenu">
                  <Link to="/productos/seguridad" onClick={() => setIsOpen(false)}>
                    PRECINTOS DE SEGURIDAD (S)
                  </Link>
                  {/* NIVEL 2 */}
                  <ul className="dropdown-level-2">
                    <li>
                      <Link
                        to="/productos/seguridad?grupo=metalico-flexible"
                        onClick={() => setIsOpen(false)}
                      >
                        METÁLICO FLEXIBLE
                      </Link>
                    </li>
                  </ul>
                </li>

                <li className="has-submenu">
                  <Link to="/productos/indicativos" onClick={() => setIsOpen(false)}>
                    PRECINTOS INDICATIVOS (I)
                  </Link>
                  {/* NIVEL 2 */}
                  <ul className="dropdown-level-2">
                    <li>
                      <Link
                        to="/productos/indicativos?grupo=plastico-ajustable"
                        onClick={() => setIsOpen(false)}
                      >
                        PLÁSTICO AJUSTABLE
                      </Link>
                    </li>
                    <li>
                      <Link
                        to="/productos/indicativos?grupo=plastico-fijo"
                        onClick={() => setIsOpen(false)}
                      >
                        PLÁSTICO FIJO
                      </Link>
                    </li>
                    <li>
                      <Link
                        to="/productos/indicativos?grupo=tipo-flecha"
                        onClick={() => setIsOpen(false)}
                      >
                        TIPO FLECHA
                      </Link>
                    </li>
                  </ul>
                </li>

                <li>
                  <Link to="/productos/especiales" onClick={() => setIsOpen(false)}>
                    PRECINTOS ESPECIALES
                  </Link>
                </li>
                <li>
                  <Link to="/productos/especializados" onClick={() => setIsOpen(false)}>
                    KITS ESPECIALIZADOS
                  </Link>
                </li>
                <li>
                  <Link to="/productos/big-bag" onClick={() => setIsOpen(false)}>
                    BOLSAS BIG BAG
                  </Link>
                </li>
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
                  <Link to="/subproductos/prodetalles/35" onClick={() => setIsOpen(false)}>LECTOR RFID</Link>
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