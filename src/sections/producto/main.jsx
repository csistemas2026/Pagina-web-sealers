import React, { useState, useEffect } from 'react';
import { useNavigate, useParams, useSearchParams } from 'react-router-dom';
import Banner from '../../components/Banner';
import Boletin from '../../components/Boletin.jsx';
import '../../styles/producto/main.css';
import { baseDeDatosCategorias, solucionesSecundarias } from '../../data/productosData';

const normalizarGrupo = (valor = '') =>
  valor
    .toString()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim()
    .replace(/\s+/g, '-');

const ETIQUETAS_GRUPO = {
  'metalico-flexible': 'Metálico Flexible',
  'metalico-fijo': 'Metálico Rígido',
  'plastico-ajustable': 'Plástico Ajustable',
  'plastico-fijo': 'Plástico Fijo',
  'tipo-flecha': 'Tipo Flecha',
  'especial': 'Especial',
};

function Main() {
  const navigate = useNavigate();
  const { id } = useParams();
  const [searchParams, setSearchParams] = useSearchParams();

  const [paginaActual, setPaginaActual] = useState(1);
  const productosPorPagina = 9;

  // Clave de la categoría activa recibida desde la URL (ej: 'alta-seguridad')
  const categoriaKey = id || 'alta-seguridad';
  const grupoParam = searchParams.get('grupo') || '';
  const grupoActivo = normalizarGrupo(grupoParam);

  // Obtener la categoría actual desde la base de datos
  const categoriaActual = baseDeDatosCategorias[categoriaKey] || {
    titulo: 'Catálogo de Productos',
    productos: []
  };

  const productosBase = categoriaActual.productos || [];

  // Filtrar por grupo/subcategoría si viene en la URL (?grupo=...)
  const listaProductos = grupoActivo
    ? productosBase.filter((prod) =>
        Array.isArray(prod.grupos)
          ? prod.grupos.some((g) => normalizarGrupo(g) === grupoActivo)
          : false
      )
    : productosBase;

  // Al cambiar la categoría o el grupo activo, reiniciamos la página y hacemos scroll arriba
  useEffect(() => {
    setPaginaActual(1);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [id, grupoActivo]);

  // Paginación
  const totalPaginas = Math.ceil(listaProductos.length / productosPorPagina);
  const indiceUltimoProducto = paginaActual * productosPorPagina;
  const indicePrimerProducto = indiceUltimoProducto - productosPorPagina;
  const productosPaginados = listaProductos.slice(indicePrimerProducto, indiceUltimoProducto);

  // Ir al detalle individual de un producto
  const handleCardClick = (item) => {
    const targetPath = item.path || `/subproductos/prodetalles/${item.id}`;
    navigate(targetPath, { state: { producto: item } });
  };

  // Cambiar de categoría desde la sección "Encuentra más Soluciones para ti"
  const handleSolutionClick = (item) => {
    const targetCategory = item.categoryKey || item.id;
    if (targetCategory) {
      navigate(`/productos/${targetCategory}`);
    }
  };

  // Limpiar filtro de grupo para ver todos los productos de la categoría actual
  const handleLimpiarGrupo = () => {
    setSearchParams({});
  };

  // Excluimos la categoría actual para que no aparezca en las opciones de abajo
  const solucionesFiltradas = (solucionesSecundarias || []).filter((item) => {
    return item.id !== categoriaKey && item.categoryKey !== categoriaKey;
  });

  // Cuando hay un grupo activo, muestra solo el nombre del grupo; si no, muestra el título de la categoría
  const tituloBanner = grupoActivo
    ? ETIQUETAS_GRUPO[grupoActivo] || grupoParam
    : categoriaActual.titulo || 'Catálogo de Productos';

  return (
    <div className="main-page-container">
      {/* Banner Superior Dinámico */}
      <Banner title={tituloBanner} />

      {/* Botón de retroceso */}
      <div className="detalle-back-container">
        <button className="btn-back" onClick={() => navigate(-1)}>
          <svg
            className="btn-back-icon"
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <line x1="19" y1="12" x2="5" y2="12"></line>
            <polyline points="12 19 5 12 12 5"></polyline>
          </svg>
          <span>Volver atrás</span>
        </button>

        {grupoActivo && (
          <button
            type="button"
            className="btn-back"
            onClick={handleLimpiarGrupo}
            style={{ marginLeft: '12px' }}
          >
            <span>Ver todos en {categoriaActual.titulo}</span>
          </button>
        )}
      </div>

      {/* SECCIÓN 1: Cuadrícula Principal Dinámica */}
      <section className="main-productos-section">
        {productosPaginados.length > 0 ? (
          <div className="main-productos-grid">
            {productosPaginados.map((item) => (
              <div
                className="main-card"
                key={item.id}
                onClick={() => handleCardClick(item)}
                style={{ cursor: 'pointer' }}
              >
                <div className="main-card-img-box">
                  <img src={item.img} alt={item.title} />

                  <div className="main-card-overlay">
                    <div className="eye-icon">
                      <i className="fa-solid fa-eye"></i>
                    </div>
                    <span className="main-card-cat">{item.category}</span>
                    <h3 className="main-card-title">{item.title}</h3>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div style={{ textAlign: 'center', padding: '40px 20px', color: '#64748b' }}>
            <p>No se encontraron productos disponibles en esta categoría o grupo.</p>
          </div>
        )}

        {/* Paginación Dinámica */}
        {totalPaginas > 1 && (
          <div className="main-pagination">
            {Array.from({ length: totalPaginas }, (_, index) => {
              const numeroPagina = index + 1;
              return (
                <span
                  key={numeroPagina}
                  className={`page-dot ${paginaActual === numeroPagina ? 'active' : ''}`}
                  onClick={() => {
                    setPaginaActual(numeroPagina);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  style={{ cursor: 'pointer' }}
                >
                  {numeroPagina}
                </span>
              );
            })}
          </div>
        )}
      </section>

      {/* SECCIÓN 2: "Encuentra más Soluciones para ti" */}
      <section className="more-solutions-section">
        <div className="solutions-header">
          <h2>Encuentra más Soluciones para ti</h2>
          <div className="red-divider"></div>
        </div>

        <div className="solutions-grid">
          {solucionesFiltradas.map((item) => (
            <div
              className="main-card"
              key={item.id}
              onClick={() => handleSolutionClick(item)}
              style={{ cursor: 'pointer' }}
            >
              <div className="main-card-img-box">
                <img src={item.img} alt={item.title} />

                <div className="main-card-overlay">
                  <div className="eye-icon">👁</div>
                  <span className="main-card-cat">{item.category}</span>
                  <h3 className="main-card-title">{item.title}</h3>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <Boletin />

    </div>
  );
}

export default Main;