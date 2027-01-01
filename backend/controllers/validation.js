
function invalid(message) { throw Object.assign(new Error(message), { status: 400 }); }
function text(value, label, required = false) {
  if (value == null || value === '') { if (required) invalid(`${label} es obligatorio`); return null; }
  if (typeof value !== 'string') invalid(`${label} debe ser texto`);
  const result = value.trim();
  if (required && !result) invalid(`${label} es obligatorio`);
  return result || null;
}
function integer(value, label, min, max) {
  if (value == null || value === '') return null;
  if (!Number.isSafeInteger(value) || value < min || value > max) invalid(`${label} inválido`);
  return value;
}
function book(body, db) {
  const title = text(body.title, 'Título', true), author = text(body.author, 'Autor', true);
  const year = integer(body.year, 'Año', -1000, 2100);
  const description = text(body.description, 'Descripción');
  const pdf = text(body.pdf_url, 'Enlace');
  if (pdf) { try { if (!['http:', 'https:'].includes(new URL(pdf).protocol)) throw Error(); } catch { invalid('El enlace debe ser HTTP o HTTPS'); } }
  const category = integer(body.category_id, 'Categoría', 1, Number.MAX_SAFE_INTEGER);
  if (category !== null && !db.prepare('SELECT id FROM categories WHERE id = ?').get(category)) invalid('La categoría no existe');
  return [title, author, year, description, pdf, category];
}
function category(body) { return [text(body.name, 'Nombre', true), text(body.description, 'Descripción')]; }
module.exports = { book, category, invalid };
