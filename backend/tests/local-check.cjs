const assert = require('node:assert/strict');
const {openDatabase}=require('../config/database');
const db=openDatabase(':memory:');
const books=require('../controllers/books.controller')(db), categories=require('../controllers/categories.controller')(db);
function call(fn,body={},record){const res={code:200,status(n){this.code=n;return this},json(v){this.value=v;return this},sendStatus(n){this.code=n;return this}};fn({body,record},res);return res;}
try {
 const c=call(categories.create,{name:'Historia'});assert.equal(c.code,201);
 const b=call(books.create,{title:'Libro',author:'Autor',category_id:c.value.id});assert.equal(b.code,201);
 assert.equal(call(books.getAll).value.length,1);
 assert.equal(call(books.getById,{},b.value).value.title,'Libro');
 assert.throws(()=>call(categories.delete,{},c.value),{status:400});
 assert.throws(()=>call(books.create,{title:' ',author:'A'}),{status:400});
 assert.throws(()=>call(books.create,{title:'T',author:'A',category_id:99}),{status:400});
 assert.throws(()=>call(books.update,{pdf_url:'javascript:alert(1)'},b.value),{status:400});
 assert.equal(call(books.update,{category_id:null},b.value).value.category_id,null);
 assert.equal(call(categories.update,{name:'Arte'},c.value).value.name,'Arte');
 assert.equal(call(books.delete,{},b.value).code,204);
 assert.equal(call(categories.delete,{},c.value).code,204);
 assert.equal(call(categories.getAll).value.length,0);
 console.log('13 comprobaciones de controladores y SQLite superadas.');
} finally {db.close();}

