const express = require('express');
module.exports = (db, table, controller, authorize) => {
  const router = express.Router();
  // table is an internal constant, never user input.
  router.param('id', (req, res, next, id) => {
    if (!/^\d+$/.test(id) || !Number.isSafeInteger(Number(id)) || Number(id) < 1) return res.status(400).json({error:'ID inválido'});
    req.record = db.prepare(`SELECT * FROM ${table} WHERE id=?`).get(Number(id));
    if (!req.record) return res.status(404).json({error:'Registro no encontrado'});
    next();
  });
  router.use((req,res,next) => ['GET','HEAD','OPTIONS'].includes(req.method) ? next() : authorize(req,res,next));
  router.get('/', controller.getAll);
  router.get('/:id', controller.getById);
  router.post('/', controller.create);
  router.put('/:id', controller.update);
  router.delete('/:id', controller.delete);
  return router;
};
