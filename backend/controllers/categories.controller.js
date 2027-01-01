const { category, invalid } = require('./validation');
module.exports = db => ({
  getAll: (req, res) => res.json(db.prepare('SELECT * FROM categories ORDER BY id DESC').all()),
  getById: (req, res) => res.json(req.record),
  create: (req, res) => res.status(201).json(db.prepare('INSERT INTO categories (name, description) VALUES (?, ?) RETURNING *').get(...category(req.body))),
  update: (req, res) => res.json(db.prepare('UPDATE categories SET name=?, description=? WHERE id=? RETURNING *').get(...category({...req.record, ...req.body}), req.record.id)),
  delete: (req, res) => {
    if (db.prepare('SELECT id FROM books WHERE category_id=? LIMIT 1').get(req.record.id)) invalid('No se puede eliminar una categoría con libros asociados');
    db.prepare('DELETE FROM categories WHERE id=?').run(req.record.id); res.sendStatus(204);
  }
});
