import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { categoriesAPI } from '../services/api';

const emptyForm = { name: '', description: '' };

function Categories() {
  const [categories, setCategories] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState(null);

  const loadCategories = async () => {
    try {
      const response = await categoriesAPI.getAll();
      setCategories(response.data);
      setError(null);
    } catch (err) {
      console.error('Error fetching categories:', err);
      setError('No se pudieron cargar las categorías. Asegúrate de que el backend esté corriendo.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadCategories();
  }, []);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!form.name.trim()) { setError("Nombre obligatorio"); return; }
    setSaving(true);
    setError(null);

    try {
      if (editingId) {
        await categoriesAPI.update(editingId, form);
      } else {
        await categoriesAPI.create(form);
      }
      setForm(emptyForm);
      setEditingId(null);
      await loadCategories();
    } catch (err) {
      console.error('Error saving category:', err);
      setError(err.response?.data?.error || 'No se pudo guardar la categoría.');
    } finally {
      setSaving(false);
    }
  };

  const handleEdit = (category) => {
    setEditingId(category.id);
    setForm({
      name: category.name,
      description: category.description || '',
    });
    setError(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCancel = () => {
    setEditingId(null);
    setForm(emptyForm);
    setError(null);
  };

  const handleDelete = async (category) => {
    if (!window.confirm(`¿Eliminar la categoría "${category.name}"?`)) return;

    try {
      await categoriesAPI.delete(category.id);
      if (editingId === category.id) {
        setEditingId(null);
        setForm(emptyForm);
      }
      await loadCategories();
    } catch (err) {
      console.error('Error deleting category:', err);
      setError(err.response?.data?.error || 'No se pudo eliminar la categoría.');
    }
  };

  return (
    <div className="category-page">
      <div className="d-flex flex-wrap page-heading">
        <h1 className="page-title">🏷️ Categorías</h1>
        <div className="d-flex flex-wrap action-gap">
          <Link
            to="/books"
            className="fw-bold text-decoration-none primary-link"
          >
            Ver Libros
          </Link>
          <Link
            to="/"
            className="fw-bold text-decoration-none neutral-link"
          >
            Inicio
          </Link>
        </div>
      </div>

      {error && (
        <div className="form-error">
          {error}
        </div>
      )}

      <form
        onSubmit={handleSubmit}
        className="d-flex flex-wrap flex-column category-form"
      >
        <h2 className="form-title">
          {editingId ? 'Editar categoría' : 'Nueva categoría'}
        </h2>

        <div>
          <label htmlFor="name" className="d-block fw-bold category-label">
            Nombre *
          </label>
          <input
            type="text"
            id="name"
            name="name"
            value={form.name}
            onChange={handleChange}
            required
            className="form-control"
          />
        </div>

        <div>
          <label htmlFor="description" className="d-block fw-bold category-label">
            Descripción
          </label>
          <textarea
            id="description"
            name="description"
            value={form.description}
            onChange={handleChange}
            rows="3"
            className="form-control"
          />
        </div>

        <div className="d-flex flex-wrap action-gap">
          <button
            type="submit"
            disabled={saving}
            className="btn btn-success"
          >
            {saving ? 'Guardando...' : editingId ? 'Actualizar categoría' : 'Crear categoría'}
          </button>
          {editingId && (
            <button
              type="button"
              onClick={handleCancel}
              className="fw-bold cancel-button"
            >
              Cancelar
            </button>
          )}
        </div>
      </form>

      {loading ? (
        <p className="text-center muted-text">Cargando categorías... 🏷️</p>
      ) : categories.length === 0 ? (
        <p className="text-center muted-text">No hay categorías aún. Crea la primera con el formulario de arriba.</p>
      ) : (
        <div className="d-flex flex-wrap flex-column category-list">
          {categories.map((category) => (
            <div
              key={category.id}
              className="d-flex flex-wrap category-card"
            >
              <div>
                <strong className="d-block metadata-value">{category.name}</strong>
                <span className="category-description">{category.description || 'Sin descripción'}</span>
              </div>
              <div className="d-flex flex-wrap small-gap">
                <button
                  type="button"
                  onClick={() => handleEdit(category)}
                  className="fw-bold small-edit"
                >
                  Editar
                </button>
                <button
                  type="button"
                  onClick={() => handleDelete(category)}
                  className="fw-bold small-delete"
                >
                  Eliminar
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Categories;
