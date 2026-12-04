import React, { useState, useEffect, useRef, Component } from 'react';
import '../../styles/homepage/Section1.css';

import inicioImg from '../../assets/images/inicio.png';
import slider2Img from '../../assets/images/slider2.jpg';
import slider3Img from '../../assets/images/slider3.jpg';
import videoHero from '../../assets/images/slider.mp4';

const SLIDES_DATA = {
  es: [
    {
      type: 'image',
      src: inicioImg,
      overlay: 'linear-gradient(to right, rgba(3, 27, 47, 0.75), rgba(3, 27, 47, 0.25))',
      title: (
        <>
          ¿SU CARGA <br />
          ESTÁ <span className="highlight-red">PROTEGIDA?</span>
        </>
      ),
      subtitle: 'EVITE ROBOS, PÉRDIDAS Y MANIPULACIONES NO AUTORIZADAS.',
      buttonText: 'VER PRECINTOS DE SEGURIDAD',
      buttonColor: '#B12028',
    },
    {
      type: 'video',
      src: videoHero,
      overlay: 'linear-gradient(to right, rgba(3, 27, 47, 0.72), rgba(3, 27, 47, 0.25))',
      title: (
        <>
          INNOVAMOS | DISEÑAMOS <br />
          <span className="highlight-red">FABRICAMOS</span>
        </>
      ),
      subtitle: (
        <>
          Detrás de cada solución, tenemos una planta de <br />
          fabricación propia comprometida con la <br />
          seguridad de tu operación.
        </>
      ),
      buttonText: 'Conócenos >',
      buttonColor: '#B12028',
    },
    {
      type: 'image',
      src: slider2Img,
      overlay: 'linear-gradient(to right, rgba(3, 27, 47, 0.78), rgba(3, 27, 47, 0.25))',
      title: (
        <>
          MÁS CONTROL | MENOS TIEMPO |{' '}
          <span className="highlight-red">MAYOR TRAZABILIDAD</span>
        </>
      ),
      subtitle:
        'Agiliza la identificación de productos y optimiza el control de tu inventario con tecnología RFID.',
      buttonText: 'Conoce la tecnología RFID >',
      buttonColor: '#B12028',
    },
    {
      type: 'image',
      src: slider3Img,
      overlay: 'linear-gradient(to right, rgba(10, 38, 22, 0.78), rgba(10, 38, 22, 0.25))',
      title: (
        <>
          <span className="highlight-green">TRANSFORMAMOS RESIDUOS</span> <br />
          EN NUEVAS OPORTUNIDADES
        </>
      ),
      subtitle:
        'Apostamos por el reciclaje y la reutilización de materiales para promover una industria más sostenible.',
      buttonText: 'Descubre nuestro compromiso sostenible >',
      buttonColor: '#1e6b34',
    },
  ],
  en: [
    {
      type: 'image',
      src: inicioImg,
      overlay: 'linear-gradient(to right, rgba(3, 27, 47, 0.75), rgba(3, 27, 47, 0.25))',
      title: (
        <>
          IS YOUR CARGO <br />
          <span className="highlight-red">PROTECTED?</span>
        </>
      ),
      subtitle: 'PREVENT THEFT, LOSSES, AND UNAUTHORIZED TAMPERING.',
      buttonText: 'VIEW SECURITY SEALS',
      buttonColor: '#B12028',
    },
    {
      type: 'video',
      src: videoHero,
      overlay: 'linear-gradient(to right, rgba(3, 27, 47, 0.72), rgba(3, 27, 47, 0.25))',
      title: (
        <>
          WE INNOVATE | WE DESIGN <br />
          <span className="highlight-red">WE MANUFACTURE</span>
        </>
      ),
      subtitle: (
        <>
          Behind every solution, we have our own <br />
          manufacturing plant committed to the <br />
          safety of your operation.
        </>
      ),
      buttonText: 'About us >',
      buttonColor: '#B12028',
    },
    {
      type: 'image',
      src: slider2Img,
      overlay: 'linear-gradient(to right, rgba(3, 27, 47, 0.78), rgba(3, 27, 47, 0.25))',
      title: (
        <>
          MORE CONTROL | LESS TIME |{' '}
          <span className="highlight-red">GREATER TRACEABILITY</span>
        </>
      ),
      subtitle:
        'Streamline product identification and optimize inventory control with RFID technology.',
      buttonText: 'Discover RFID technology >',
      buttonColor: '#B12028',
    },
    {
      type: 'image',
      src: slider3Img,
      overlay: 'linear-gradient(to right, rgba(10, 38, 22, 0.78), rgba(10, 38, 22, 0.25))',
      title: (
        <>
          <span className="highlight-green">WE TRANSFORM WASTE</span> <br />
          INTO NEW OPPORTUNITIES
        </>
      ),
      subtitle:
        'We are committed to recycling and reusing materials to promote a more sustainable industry.',
      buttonText: 'Discover our sustainability commitment >',
      buttonColor: '#1e6b34',
    },
  ],
};

class HeroErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) {
      return (
        <section
          className="hero-section"
          style={{
            position: 'relative',
            overflow: 'hidden',
            minHeight: '420px',
            backgroundColor: '#031b2f',
            backgroundImage: `url(${inicioImg})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            display: 'flex',
            alignItems: 'center',
          }}
        >
          <div className="hero-content" style={{ position: 'relative', zIndex: 2 }}>
            <h1 className="hero-title">SEALERS | EVIDENT</h1>
            <button
              type="button"
              onClick={() => this.setState({ hasError: false })}
              className="hero-button"
              style={{ backgroundColor: '#B12028' }}
            >
              Recargar banner
            </button>
          </div>
        </section>
      );
    }
    return this.props.children;
  }
}

function detectLang() {
  const htmlLang = (document.documentElement.lang || '').toLowerCase();
  if (htmlLang.startsWith('en')) return 'en';
  return 'es';
}

function Section1Inner() {
  const [lang, setLang] = useState(detectLang);
  const [currentSlide, setCurrentSlide] = useState(0);
  const videoRef = useRef(null);

  useEffect(() => {
    const updateLang = () => setLang(detectLang());
    updateLang();

    const observer = new MutationObserver(updateLang);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['lang', 'class'],
    });

    window.addEventListener('languagechange', updateLang);
    return () => {
      observer.disconnect();
      window.removeEventListener('languagechange', updateLang);
    };
  }, []);

  const slides = SLIDES_DATA[lang] || SLIDES_DATA.es;
  const safeIndex = currentSlide % slides.length;
  const activeSlide = slides[safeIndex] || SLIDES_DATA.es[0];

  const goToNext = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const goToPrev = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  useEffect(() => {
    if (activeSlide.type === 'video' && videoRef.current) {
      videoRef.current.currentTime = 0;
      videoRef.current.play().catch(() => {});
    }
  }, [safeIndex, activeSlide.type]);

  return (
    <section
      className="hero-section"
      translate="no"
      style={{ overflow: 'hidden', position: 'relative' }}
    >
      {slides.map((slide, index) => {
        const isActive = safeIndex === index;
        return (
          <div
            key={`${lang}-${index}`}
            className="hero-slide-layer"
            style={{
              position: 'absolute',
              inset: 0,
              width: '100%',
              height: '100%',
              opacity: isActive ? 1 : 0,
              pointerEvents: isActive ? 'auto' : 'none',
              transition: 'opacity 0.5s ease-in-out',
              zIndex: 1,
            }}
          >
            {slide.type === 'video' ? (
              <video
                ref={videoRef}
                src={slide.src}
                autoPlay
                muted
                playsInline
                loop
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  display: 'block',
                }}
              />
            ) : (
              <div
                style={{
                  width: '100%',
                  height: '100%',
                  backgroundImage: `url(${slide.src})`,
                  backgroundSize: 'cover',
                  backgroundPosition: 'center',
                  backgroundRepeat: 'no-repeat',
                }}
              />
            )}

            <div
              style={{
                position: 'absolute',
                inset: 0,
                background: slide.overlay,
                pointerEvents: 'none',
              }}
            />
          </div>
        );
      })}

      {/* Flecha Izquierda */}
      <button
        type="button"
        onClick={goToPrev}
        aria-label={lang === 'en' ? 'Previous slide' : 'Diapositiva anterior'}
        className="slider-arrow slider-arrow-left"
        style={{ zIndex: 3 }}
      >
        &#8249;
      </button>

      {/* Flecha Derecha */}
      <button
        type="button"
        onClick={goToNext}
        aria-label={lang === 'en' ? 'Next slide' : 'Siguiente diapositiva'}
        className="slider-arrow slider-arrow-right"
        style={{ zIndex: 3 }}
      >
        &#8250;
      </button>

      {/* Contenido de texto y botón */}
      <div
        key={`content-${lang}-${safeIndex}`}
        className="hero-content"
        style={{ position: 'relative', zIndex: 2 }}
      >
        <h1 className="hero-title">{activeSlide.title}</h1>

        <p className="hero-subtitle" style={{ whiteSpace: 'pre-line' }}>
          {activeSlide.subtitle}
        </p>

        <button
          type="button"
          className="hero-button"
          style={{ backgroundColor: activeSlide.buttonColor }}
        >
          {activeSlide.buttonText}
        </button>
      </div>
    </section>
  );
}

function Section1() {
  return (
    <HeroErrorBoundary>
      <Section1Inner />
    </HeroErrorBoundary>
  );
}

export default Section1;