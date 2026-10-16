import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import Banner from '../../components/Banner'; // Importamos el componente Banner
import Boletin from '../../components/Boletin.jsx';
import blogPosts from '../../data/blogData'; // Ajusta la ruta a blogData.js si tu carpeta difiere
import imgBlog from '../../assets/images/blog1.png';
import '../../styles/blog/blog.css'; // Ajusta la ruta a tu CSS

export const BlogDetalle = () => {
  const { id } = useParams();

  // Scroll al tope cada vez que cambie el parámetro ID de la URL
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  // Buscar el post según el ID recibido por la URL (o el primero por defecto)
  const post = blogPosts.find((item) => item.id === id) || blogPosts[0];

  // Obtener publicaciones ordenadas por fecha (más reciente primero), excluyendo el post actual
  const latestPosts = [...blogPosts]
    .filter((item) => item.id !== post.id)
    .sort((a, b) => new Date(b.date) - new Date(a.date))
    .slice(0, 4);

  // --- LÓGICA DE PUBLICACIONES ALEATORIAS CON EFECTO DE VOLTEO ---
  const getRandomPosts = () => {
    const available = blogPosts.filter((item) => item.id !== post.id);
    const shuffled = [...available].sort(() => 0.5 - Math.random());
    return shuffled.slice(0, 3);
  };

  const [relatedPosts, setRelatedPosts] = useState(() => getRandomPosts());
  const [isFlipping, setIsFlipping] = useState(false);

  useEffect(() => {
    // Carga inicial al cambiar de post
    setRelatedPosts(getRandomPosts());

    // Cambia aleatoriamente cada 6 segundos con el efecto de volteo
    const interval = setInterval(() => {
      setIsFlipping(true);

      setTimeout(() => {
        setRelatedPosts(getRandomPosts());
        setIsFlipping(false);
      }, 300); // Mitad de la animación para hacer el cambio invisible
    }, 6000);

    return () => clearInterval(interval);
  }, [id]);

  return (
    <div className="blog-page-container" key={id}>
      {/* Banner Superior */}
      <Banner title={post.category} />

      {/* Contenedor con Layout de 2 Columnas (Detalle + Sidebar de Últimas Publicaciones) */}
      <div className="blog-detalle-layout-container">
        {/* Tarjeta Principal del Detalle */}
        <div className="blog-detalle-wrapper">
          <div className="blog-detalle-card">
            
            {/* 1. Imagen Superior */}
            <div className="blog-detalle-img-container">
              <img 
                src={post.image && post.image !== '/images/blog/default.jpg' ? post.image : imgBlog} 
                alt={post.title} 
                className="blog-detalle-main-img" 
              />
            </div>

            {/* 2. Título */}
            <h2 className="blog-detalle-title">{post.title}</h2>

            {/* 3. Metadatos */}
            <div className="blog-detalle-meta">
              {post.date && <span>📅 {post.date}</span>}
              {post.location && <span>📍 {post.location}</span>}
            </div>

            {/* 4. Contenido renderizado correctamente con HTML nativo */}
            <div 
              className="blog-detalle-section"
              dangerouslySetInnerHTML={{ __html: post.descripcion }}
            />

            {/* 5. Compartir */}
            <div className="blog-detalle-share">
              <span>Compartir:</span>
              <div className="blog-social-icons">
                <a 
                  href="https://www.linkedin.com/company/corporacionsealers" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="social-icon-btn" 
                  title="LinkedIn"
                >
                  <i className="fab fa-linkedin-in"></i>
                </a>
                <a 
                  href="https://www.facebook.com/CorporacionSealers/" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="social-icon-btn" 
                  title="Facebook"
                >
                  <i className="fab fa-facebook-f"></i>
                </a>
                <a href="#twitter" className="social-icon-btn" title="X / Twitter">
                  <i className="fab fa-x-twitter"></i>
                </a>    
              </div>
            </div>

          </div>
        </div>

        {/* Sidebar Lateral: Últimas Publicaciones */}
        <aside className="blog-sidebar-ultimas">
          <div className="sidebar-card">
            <h3 className="sidebar-title">Últimas publicaciones</h3>
            <div className="sidebar-posts-list">
              {latestPosts.map((latPost) => (
                <Link to={`/blog/${latPost.id}`} className="sidebar-post-item" key={latPost.id}>
                  <div className="sidebar-post-img-container">
                    <img 
                      src={latPost.image && latPost.image !== '/images/blog/default.jpg' ? latPost.image : imgBlog} 
                      alt={latPost.title} 
                      className="sidebar-post-img" 
                    />
                  </div>
                  <div className="sidebar-post-content">
                    <h4 className="sidebar-post-title">{latPost.title}</h4>
                    {latPost.date && <span className="sidebar-post-date">{latPost.date}</span>}
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </aside>
      </div>

      {/* Sección Inferior: Encuentra más Publicaciones */}
      <section className="related-blog-section">
        <div className="related-header">
          <h2>Encuentra más Publicaciones</h2>
          <div className="red-divider"></div>
        </div>

        <div className="blog-grid">
          {relatedPosts.map((relPost) => (
            <Link 
              to={`/blog/${relPost.id}`} 
              className={`blog-card-link ${isFlipping ? 'flip-effect' : ''}`} 
              key={relPost.id}
            >
              <div className="blog-card">
                <div className="blog-img-container">
                  <img 
                    src={relPost.image && relPost.image !== '/images/blog/default.jpg' ? relPost.image : imgBlog} 
                    alt={relPost.title} 
                    className="blog-img" 
                  />
                </div>
                <div className="blog-text-content">
                  <span className="blog-category">{relPost.category}</span>
                  <h3 className="blog-title">{relPost.title}</h3>
                </div>
                <div className="blog-card-footer">
                  {relPost.date && <div className="blog-meta-item">📅 {relPost.date}</div>}
                  {relPost.location && <div className="blog-meta-item">📍 {relPost.location}</div>}
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <Boletin />

    </div>
  );
};

export default BlogDetalle;