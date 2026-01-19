const mysql = require('mysql2/promise');

(async () => {
  try {
    const conn = await mysql.createConnection({ host: 'localhost', user: 'root', password: '', database: 'money_app' });
    const [rows] = await conn.query('SELECT id, card_type, amount, created_at FROM cards ORDER BY id DESC LIMIT 10');
    console.log(rows);
    await conn.end();
  } catch (err) {
    console.error(err.message || err);
    process.exit(1);
  }
})()
