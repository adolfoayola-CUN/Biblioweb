const { openDatabase } = require('./config/database');
const createApp = require('./app');
const port = Number(process.env.PORT || 3000);
const host = process.env.HOST || '127.0.0.1';
const adminKey = process.env.ADMIN_KEY || '';
if ((host !== '127.0.0.1' || process.env.NODE_ENV === 'production') && !adminKey) throw Error('Configura ADMIN_KEY antes de exponer el servidor');
createApp(openDatabase(process.env.DB_PATH), {adminKey, origin:process.env.FRONTEND_ORIGIN}).listen(port, host, () => console.log(`API: http://${host}:${port}/api/books`));
