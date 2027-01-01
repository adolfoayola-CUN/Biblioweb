const express = require('express');
const cors = require('cors');
const crud = require('./routes/crud');
function createApp(db, { adminKey = '', origin = 'http://localhost:5173' } = {}) {
  const app = express();
  app.disable('x-powered-by');
  app.use(cors({ origin }));
  app.use(express.json({limit:'100kb'}));
  function authorize(req,res,next) {
    if (adminKey && !req.get('Authorization')) return res.status(401).json({error:'Se requiere clave administrativa'});
    if (adminKey && req.get('Authorization') !== `Bearer ${adminKey}`) return res.status(403).json({error:'Clave incorrecta'});
    if (['POST','PUT'].includes(req.method) && (!req.body || typeof req.body !== 'object' || Array.isArray(req.body))) return res.status(400).json({error:'Se requiere un objeto JSON'});
    next();
  }
  app.use('/api/books', crud(db,'books',require('./controllers/books.controller')(db),authorize));
  app.use('/api/categories', crud(db,'categories',require('./controllers/categories.controller')(db),authorize));
  app.use((req,res) => res.status(404).json({error:'Ruta no encontrada'}));
  app.use((err,req,res,next) => {
    const status = err.status === 400 || err.status === 413 ? err.status : 500;
    if (status === 500) console.error(err);
    res.status(status).json({error:status === 500 ? 'Error interno del servidor' : err.type === 'entity.parse.failed' ? 'JSON inválido' : err.message});
  });
  return app;
}
module.exports = createApp;
