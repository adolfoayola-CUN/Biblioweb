import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { booksAPI, categoriesAPI } from '../services/api';

function BookDetail() {
  const { id } = useParams();
  const [book, setBook] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [bookResponse, categoriesResponse] = await Promise.all([
          booksAPI.getById(id),
          categoriesAPI.getAll(),
        ]);
        setBook(bookResponse.data);
        setCategories(categoriesResponse.data);
        setLoading(false);
      } catch (err) {
        console.error('Error fetching book:', err);
        setError('No se pudo cargar el libro. Asegúrate de que el backend esté corriendo.');
        setLoading(false);
      };
    };

    fetchData();
  }, [id]);

  if (loading) {
    return (
      <div className="text-center page-padding">
        <p className="loading-text">Cargando libro... 📚</p>
      </div>
    );
  }

  if (error || !book) {
    return (
      <div className="text-center error-panel">
        <p className="error-text">{error || 'Libro no encontrado'}</p>
      </div>
    );
  }

  const getCategoryName = (categoryId) => {
    const category = categories.find((cat) => cat.id === categoryId);
    return category ? category.name : 'Sin categoría';
  };

  return (
    <div className="detail-page">
      <div className="section-gap">
        <Link to="/books" className="text-decoration-none back-link">
          ← Volver a la lista de libros
        </Link>
      </div>

      <div
        className="detail-card"
      >
        <h1 className="detail-title">{book.title}</h1>
        
        <div className="metadata-grid">
          <div>
            <strong className="d-block metadata-label">Autor</strong>
            <span className="metadata-value">{book.author}</span>
          </div>
          <div>
            <strong className="d-block metadata-label">Año</strong>
            <span className="metadata-value">{book.year}</span>
          </div>
          <div>
            <strong className="d-block metadata-label">Categoría</strong>
            <span className="metadata-value">{getCategoryName(book.category_id)}</span>
          </div>
        </div>

        {book.description && (
          <div className="section-gap">
            <h2 className="section-title">Descripción</h2>
            <p className="description">{book.description}</p>
          </div>
        )}

        {/^https?:\/\//i.test(book.pdf_url || "") && (
          <div className="section-gap">
            <h2 className="section-title">PDF</h2>
            <a
              href={book.pdf_url}
              target="_blank"
              rel="noopener noreferrer"
              className="fw-bold text-decoration-none pdf-button"
            >
              📖 Leer PDF
            </a>
          </div>
        )}

        <div className="d-flex flex-wrap detail-actions">
          <Link
            to={`/books/${id}/edit`}
            className="text-center fw-bold text-decoration-none edit-button"
          >
            ✏️ Editar Libro
          </Link>

          <button
            onClick={() => {
              if (window.confirm('¿Estás seguro de que quieres eliminar este libro?')) {
                booksAPI.delete(id)
                  .then(() => {
                    window.location.href = '/books';
                  })
                  .catch((err) => {
                    console.error('Error deleting book:', err);
                    alert(err.response?.data?.error || 'Error al eliminar el libro');
                  });
              }
            }}
            className="text-center fw-bold delete-button"
          >
            🗑️ Eliminar Libro
          </button>
        </div>
      </div>
    </div>
  );
}

export default BookDetail;
