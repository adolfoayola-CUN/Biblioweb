const { book } = require('./validation');
module.exports = db => ({
  getAll: (req, res) => res.json(db.prepare('SELECT * FROM books ORDER BY id DESC').all()),
  getById: (req, res) => res.json(req.record),
  create: (req, res) => res.status(201).json(db.prepare('INSERT INTO books (title, author, year, description, pdf_url, category_id) VALUES (?, ?, ?, ?, ?, ?) RETURNING *').get(...book(req.body, db))),
  update: (req, res) => res.json(db.prepare('UPDATE books SET title=?, author=?, year=?, description=?, pdf_url=?, category_id=? WHERE id=? RETURNING *').get(...book({...req.record, ...req.body}, db), req.record.id)),
  delete: (req, res) => { db.prepare('DELETE FROM books WHERE id=?').run(req.record.id); res.sendStatus(204); }
});
