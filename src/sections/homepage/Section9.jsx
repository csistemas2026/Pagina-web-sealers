import React from 'react';
import { useNavigate } from 'react-router-dom';
import '../../styles/homepage/Section9.css';
import blogPosts from '../../data/blogData.js'; // 👈 Importamos tu variable central de datos

function Section9() {
  const navigate = useNavigate();

  // Ordenamos de más reciente a más antigua y tomamos solo los primeros 3
  const latestPosts = [...blogPosts]
    .sort((a, b) => new Date(b.date) - new Date(a.date))
    .slice(0, 3);

  return (
    <section className="blog-section">
      <div className="blog-master-container">
        
        {/* Encabezado de la sección */}
        <h2 className="blog-main-title">Últimas Publicaciones</h2>
        <span className="blog-title-line"></span>

        {/* Rejilla de Publicaciones Dinámicas */}
        <div className="blog-grid">
          
          {/* 👈 Recorremos únicamente las 3 publicaciones más recientes */}
          {latestPosts.map((article) => (
            <article 
              className="blog-card" 
              key={article.id}
              onClick={() => navigate(`/blog/${article.id}`)}
              style={{ cursor: 'pointer' }}
            >
              <div className="blog-card-image">
                <img src={article.image} alt={article.title} />
              </div>

              <div className="blog-card-content">
                <span className="blog-category">{article.category}</span>
                <h3 className="blog-card-title">{article.title}</h3>
              </div>

              {/* 👈 Fuera del content, pegado al borde inferior con los iconos de fecha y ubicación */}
              <div className="blog-card-meta">
                <span className="meta-date">
                  📅 {article.date}
                </span>
                <span className="meta-location">
                  📍 {article.location}
                </span>
              </div>
            </article>
          ))}

        </div>

        {/* Texto informativo y botón de acción */}
        <p className="blog-footer-text">Entérate de todas nuestras publicaciones</p>
        <button onClick={() => navigate('/blog')} className="blog-btn">
          ESTO Y MÁS EN NUESTRO BLOG <i className="fa-solid fa-chevron-right"></i>
        </button>

      </div>
    </section>
  );
}

export default Section9;