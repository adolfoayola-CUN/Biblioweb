const request = require('supertest');
const { openDatabase } = require('../config/database');
const createApp = require('../app');
let db, api;
const key = 'Bearer test-key';
beforeEach(() => { db = openDatabase(':memory:'); api = request(createApp(db,{adminKey:'test-key'})); });
afterEach(() => db.close());
const write = (method,url,body) => api[method](url).set('Authorization',key).send(body);
async function category() { return (await write('post','/api/categories',{name:'Literatura'}).expect(201)).body; }
async function book() { const c=await category(); return (await write('post','/api/books',{title:'Libro',author:'Autor',category_id:c.id}).expect(201)).body; }
test('categorías: crear, listar, consultar, actualizar y eliminar', async()=>{const c=await category(); await api.get('/api/categories').expect(200).expect(r=>expect(r.body).toHaveLength(1)); await api.get(`/api/categories/${c.id}`).expect(200); await write('put',`/api/categories/${c.id}`,{name:'Historia'}).expect(200).expect(r=>expect(r.body.name).toBe('Historia')); await write('delete',`/api/categories/${c.id}`).expect(204);});
test('libros: CRUD y limpiar categoría',async()=>{const b=await book(); await api.get('/api/books').expect(200).expect(r=>expect(r.body).toHaveLength(1)); await api.get(`/api/books/${b.id}`).expect(200); await write('put',`/api/books/${b.id}`,{category_id:null}).expect(200).expect(r=>expect(r.body.category_id).toBeNull()); await write('delete',`/api/books/${b.id}`).expect(204); await api.get(`/api/books/${b.id}`).expect(404);});
test('rechaza título vacío',async()=>{await write('post','/api/books',{title:' ',author:'A'}).expect(400);});
test('rechaza categoría inexistente',async()=>{await write('post','/api/books',{title:'T',author:'A',category_id:99}).expect(400);});
test('protege categoría asociada',async()=>{const b=await book();await write('delete',`/api/categories/${b.category_id}`).expect(400);});
test('rechaza URL peligrosa',async()=>{await write('post','/api/books',{title:'T',author:'A',pdf_url:'javascript:alert(1)'}).expect(400);});
test('autorización 401 y 403',async()=>{await api.post('/api/categories').send({name:'X'}).expect(401);await api.post('/api/categories').set('Authorization','Bearer wrong').send({name:'X'}).expect(403);});
test('rechaza ID inválido y recurso inexistente',async()=>{await api.get('/api/books/abc').expect(400);await api.get('/api/books/99').expect(404);});
test('validación de actualización',async()=>{const b=await book();await write('put',`/api/books/${b.id}`,{year:'abc'}).expect(400);});
