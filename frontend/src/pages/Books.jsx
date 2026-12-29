import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { booksAPI, categoriesAPI } from '../services/api';

function Books() {
  const [books, setBooks] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchBooks = async () => {
      try {
        const [booksResponse, categoriesResponse] = await Promise.all([
          booksAPI.getAll(),
          categoriesAPI.getAll(),
        ]);
        setBooks(booksResponse.data);
        setCategories(categoriesResponse.data);
        setLoading(false);
      } catch (err) {
        console.error('Error fetching books:', err);
        setError('No se pudieron cargar los libros. Asegúrate de que el backend esté corriendo.');
        setLoading(false);
      };
    };

    fetchBooks();
  }, []);

  const getCategoryName = (categoryId) => {
    const category = categories.find((cat) => cat.id === categoryId);
    return category ? category.name : 'Sin categoría';
  };

  if (loading) {
    return (
      <div className="text-center page-padding">
        <p className="loading-text">
          Cargando libros... 📚
        </p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center error-panel">
        <p className="error-text">{error}</p>
      </div>
    );
  }

  if (books.length === 0) {
    return (
      <div className="text-center page-padding">
        <h2 className="empty-title">No hay libros aún</h2>
        <p className="empty-description">
          ¡Agrega tu primer libro para comenzar!
        </p>
        <Link
          to="/books/new"
          className="text-decoration-none catalog-link"
        >
          Agregar Libro
        </Link>
        <Link
          to="/categories"
          className="text-decoration-none category-link-spaced"
        >
          Categorías
        </Link>
      </div>
    );
  }

  return (
    <div className="page-padding">
      <div className="d-flex flex-wrap page-heading">
        <h1 className="page-title">📚 Mi Biblioteca</h1>
        <div className="d-flex flex-wrap action-gap">
          <Link
            to="/categories"
            className="fw-bold text-decoration-none category-link"
          >
            Categorías
          </Link>
          <Link
            to="/books/new"
            className="fw-bold text-decoration-none new-book-link"
          >
            + Nuevo Libro
          </Link>
        </div>
      </div>

      <div className="book-grid">
        {books.map((book) => (
          <div
            key={book.id}
            className="book-card"
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-4px)';
              e.currentTarget.style.boxShadow = '0 4px 16px rgba(0,0,0,0.15)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = '0 2px 8px rgba(0,0,0,0.1)';
            }}
          >
            <Link to={`/books/${book.id}`} className="text-decoration-none book-link">
              <h3 className="book-title">
                {book.title}
              </h3>
              <p className="book-meta">
                <strong>Autor:</strong> {book.author}
              </p>
              <p className="book-meta">
                <strong>Año:</strong> {book.year || '—'}
              </p>
              <p className="book-meta">
                <strong>Categoría:</strong> {getCategoryName(book.category_id)}
              </p>
              {book.description && (
                <p className="book-description">
                  {book.description.substring(0, 100)}{book.description.length > 100 ? '...' : ''}
                </p>
              )}
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Books;
