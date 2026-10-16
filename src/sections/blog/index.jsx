import React, { useState, useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import Banner from '../../components/Banner'; // Importamos el componente Banner
import Boletin from '../../components/Boletin.jsx';
import '../../styles/blog/blog.css';
import blogPosts from '../../data/blogData.js';

export const Blog = () => {
  // Capturamos el parámetro de la categoría de la URL (si existe)
  const { categoria } = useParams();
  
  const [paginaActual, setPaginaActual] = useState(1);
  const postsPorPagina = 9;

  // Cada vez que cambie la categoría en la URL, reseteamos la página a la 1
  useEffect(() => {
    setPaginaActual(1);
  }, [categoria]);

  // Si hay una categoría en la URL, filtramos; si no, mostramos todos los posts
  const listaPosts = categoria 
    ? blogPosts.filter(post => post.category.toLowerCase() === categoria.toLowerCase())
    : blogPosts || [];

  const totalPaginas = Math.ceil(listaPosts.length / postsPorPagina);
  const indiceUltimoPost = paginaActual * postsPorPagina;
  const indicePrimerPost = indiceUltimoPost - postsPorPagina;
  const postsPaginados = listaPosts.slice(indicePrimerPost, indiceUltimoPost);

  // Determinamos el título dinámico para el Banner
  let tituloBanner = "Blog y Noticias";
  if (categoria) {
    tituloBanner = categoria.charAt(0).toUpperCase() + categoria.slice(1).toLowerCase();
  }

  return (
    <div className="blog-page-container">
      {/* Banner Superior Dinámico */}
      <Banner title={tituloBanner} />

      {/* Contenido Principal de Blog */}
      <div className="blog-content-wrapper">
        {postsPaginados.length > 0 ? (
          <>
            <div className="blog-grid">
              {postsPaginados.map((post) => (
                <Link to={`/blog/${post.id}`} className="blog-card-link" key={post.id}>
                  <div className="blog-card">
                    {/* Imagen de la tarjeta */}
                    <div className="blog-img-container">
                      <img src={post.image} alt={post.title} className="blog-img" />
                    </div>

                    {/* Contenido de texto */}
                    <div className="blog-text-content">
                      <span className="blog-category">{post.category}</span>
                      <h3 className="blog-title">{post.title}</h3>
                    </div>

                    {/* Pie de la tarjeta (Fecha y Ubicación) */}
                    <div className="blog-card-footer">
                      <div className="blog-meta-item">
                        <span className="meta-icon">📅</span> {post.date}
                      </div>
                      <div className="blog-meta-item">
                        <span className="meta-icon">📍</span> {post.location}
                      </div>
                    </div>
                  </div>
                </Link>
              ))}
            </div>

            {/* Paginación Dinámica de 9 en 9 */}
            {totalPaginas > 1 && (
              <div className="blog-pagination">
                {Array.from({ length: totalPaginas }, (_, index) => {
                  const numeroPagina = index + 1;
                  return (
                    <button
                      key={numeroPagina}
                      className={`page-btn ${paginaActual === numeroPagina ? 'active' : ''}`}
                      onClick={() => setPaginaActual(numeroPagina)}
                    >
                      {numeroPagina}
                    </button>
                  );
                })}
              </div>
            )}
          </>
        ) : (
          <div className="no-content-message" style={{ textAlign: 'center', padding: '60px 20px' }}>
            <h3>Próximamente</h3>
            <p>Estamos preparando contenido exclusivo para esta sección.</p>
          </div>
        )}
      </div>
      
      <Boletin />

    </div>
  );
};

export default Blog;