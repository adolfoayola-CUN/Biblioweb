import React from 'react';
import { Link } from 'react-router-dom';

function Home() {
  return (
    <div className="text-center home-page">
      <h1 className="home-title">📚 Biblioweb</h1>
      <p className="home-subtitle">
        Tu biblioteca digital personal
      </p>
      <div className="d-flex flex-wrap home-actions">
        <Link
          to="/books"
          className="fw-bold text-decoration-none home-catalog"
        >
          Ver Libros
        </Link>
        <Link
          to="/books/new"
          className="fw-bold text-decoration-none home-new"
        >
          Agregar Libro
        </Link>
        <Link
          to="/categories"
          className="fw-bold text-decoration-none home-categories"
        >
          Categorías
        </Link>
      </div>
    </div>
  );
}

export default Home;
