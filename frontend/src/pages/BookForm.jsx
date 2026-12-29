import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { booksAPI, categoriesAPI } from '../services/api';

function BookForm() {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEditing = !!id;

  const [formData, setFormData] = useState({
    title: '',
    author: '',
    year: '',
    description: '',
    pdf_url: '',
    category_id: '',
  });

  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState(null);
  const [loadFailed, setLoadFailed] = useState(false);

  useEffect(() => {
    const loadData = async () => {
      try {
        const [booksResponse, categoriesResponse] = await Promise.all([
          isEditing ? booksAPI.getById(id) : Promise.resolve({ data: [] }),
          categoriesAPI.getAll(),
        ]);

        if (isEditing) {
          const book = booksResponse.data;
          setFormData({
            title: book.title || '',
            author: book.author || '',
            year: book.year ?? '',
            description: book.description || '',
            pdf_url: book.pdf_url || '',
            category_id: book.category_id ?? '',
          });
        }
        setCategories(categoriesResponse.data);
        setLoading(false);
      } catch (err) {
        console.error('Error loading data:', err);
        setError('No se pudieron cargar los datos.');
        setLoadFailed(true);
        setLoading(false);
      };
    };

    loadData();
  }, [id, isEditing]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.title.trim() || !formData.author.trim()) { setError("Título y autor son obligatorios"); return; }
    setSubmitting(true);
    setError(null);

    try {
      const payload = {
        title: formData.title,
        author: formData.author,
        year: formData.year === '' ? null : Number(formData.year),
        description: formData.description || null,
        pdf_url: formData.pdf_url || null,
        category_id: formData.category_id === '' ? null : Number(formData.category_id),
      };

      if (isEditing) {
        await booksAPI.update(id, payload);
      } else {
        await booksAPI.create(payload);
      }
      navigate('/books');
    } catch (err) {
      console.error('Error saving book:', err);
      setError(err.response?.data?.error || 'No se pudo guardar el libro.');
    } finally {
      setSubmitting(false);
    };
  };

  if (loadFailed) return <div className="container py-4"><p role="alert">{error}</p><Link to="/books">Volver</Link></div>;
  if (loading) {
    return (
      <div className="text-center page-padding">
        <p className="loading-text">Cargando... 📚</p>
      </div>
    );
  }

  return (
    <div className="book-form-page">
      <div className="section-gap">
        <Link to="/books" className="text-decoration-none form-back-link">
          ← Volver a la lista de libros
        </Link>
        <Link to="/categories" className="text-decoration-none form-category-link">
          Gestionar categorías
        </Link>
      </div>

      <h1 className="book-form-title">
        {isEditing ? 'Editar Libro' : 'Agregar Nuevo Libro'}
      </h1>

      {error && (
        <div className="form-error">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="d-flex flex-wrap flex-column form-gap">
        <div>
          <label htmlFor="title" className="d-block fw-bold field-label">
            Título *
          </label>
          <input
            type="text"
            id="title"
            name="title"
            value={formData.title}
            onChange={handleChange}
            required
            className="form-control"
          />
        </div>

        <div>
          <label htmlFor="author" className="d-block fw-bold field-label">
            Autor *
          </label>
          <input
            type="text"
            id="author"
            name="author"
            value={formData.author}
            onChange={handleChange}
            required
            className="form-control"
          />
        </div>

        <div className="form-grid">
          <div>
            <label htmlFor="year" className="d-block fw-bold field-label">
              Año
            </label>
            <input
              type="number"
              id="year"
              name="year"
              value={formData.year}
              onChange={handleChange}
              min="-1000"
              max="2100"
              className="form-control"
            />
          </div>

          <div>
            <label htmlFor="category" className="d-block fw-bold field-label">
              Categoría
            </label>
            <select
              id="category"
              name="category_id"
              value={formData.category_id ?? ''}
              onChange={handleChange}
              className="form-select"
            >
              <option value="">Seleccionar...</option>
              {categories.map((category) => (
                <option key={category.id} value={category.id}>
                  {category.name}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <label htmlFor="description" className="d-block fw-bold field-label">
            Descripción
          </label>
          <textarea
            id="description"
            name="description"
            value={formData.description}
            onChange={handleChange}
            rows="4"
            className="form-control"
          />
        </div>

        <div>
          <label htmlFor="pdf_url" className="d-block fw-bold field-label">
            URL del PDF (opcional)
          </label>
          <input
            type="url"
            id="pdf_url"
            name="pdf_url"
            value={formData.pdf_url}
            onChange={handleChange}
            placeholder="https://ejemplo.com/libro.pdf"
            className="form-control"
          />
        </div>

        <div className="d-flex flex-wrap form-actions">
          <button
            type="submit"
            disabled={submitting}
            className="btn btn-success"
          >
            {submitting ? 'Guardando...' : isEditing ? 'Actualizar Libro' : 'Guardar Libro'}
          </button>

          <Link
            to="/books"
            className="text-center fw-bold text-decoration-none form-cancel"
          >
            Cancelar
          </Link>
        </div>
      </form>
    </div>
  );
}

export default BookForm;
