import React, { useEffect, useRef, useState } from 'react';
import '../../styles/conocenos/Section1.css';
import videoBanner from '../../assets/images/videoconocenos.mp4';

function Section1() {
  const videoRef = useRef(null);
  const [isMuted, setIsMuted] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    // Intenta reproducir automáticamente CON sonido al entrar
    video.muted = false;
    video.play()
      .then(() => {
        setIsMuted(false);
      })
      .catch(() => {
        // Si el navegador bloquea el audio automático, arranca en silencio
        video.muted = true;
        setIsMuted(true);
        video.play().catch(() => {});
      });
  }, []);

  const toggleSound = (e) => {
    e.stopPropagation();
    const video = videoRef.current;
    if (!video) return;

    const nextMuted = !isMuted;
    video.muted = nextMuted;
    setIsMuted(nextMuted);
    if (!nextMuted) {
      video.play().catch(() => {});
    }
  };

  return (
    <section
      className="section1-hero"
      onClick={toggleSound}
      style={{ position: 'relative' }}
    >
      <video
        ref={videoRef}
        className="section1-video"
        src={videoBanner}
        autoPlay
        loop
        playsInline
      />

      {isMuted && (
        <button
          type="button"
          onClick={toggleSound}
          aria-label="Activar sonido"
          title="Activar sonido"
          style={{
            position: 'absolute',
            bottom: '36px',
            left: '50%',
            transform: 'translateX(-50%)',
            zIndex: 3,
            width: '52px',
            height: '52px',
            borderRadius: '50%',
            border: '1px solid rgba(255, 255, 255, 0.45)',
            backgroundColor: 'rgba(3, 27, 47, 0.82)',
            color: '#ffffff',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
            boxShadow: '0 6px 18px rgba(0, 0, 0, 0.35)',
          }}
        >
          {/* Ícono de parlante muteado */}
          <svg
            width="22"
            height="22"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
            <line x1="23" y1="9" x2="17" y2="15" />
            <line x1="17" y1="9" x2="23" y2="15" />
          </svg>
        </button>
      )}
    </section>
  );
}

export default Section1;