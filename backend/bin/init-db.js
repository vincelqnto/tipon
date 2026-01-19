const mysql = require('mysql2/promise');

(async () => {
  const config = {
    host: 'localhost',
    user: 'root',
    password: ''
  }

  try {
    const conn = await mysql.createConnection(config)
    console.log('Connected to MySQL (no default database)')

    await conn.query('CREATE DATABASE IF NOT EXISTS `money_app` DEFAULT CHARACTER SET utf8mb4')
    console.log('Ensured database `money_app` exists')

    await conn.changeUser({ database: 'money_app' })

    const createTable = `
      CREATE TABLE IF NOT EXISTS cards (
        id INT AUTO_INCREMENT PRIMARY KEY,
        card_type INT NOT NULL,
        amount DECIMAL(10,2) NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
    `

    await conn.query(createTable)
    console.log('Ensured table `cards` exists')

    await conn.end()
    console.log('Done')
  } catch (err) {
    console.error('Failed to initialize DB — check MySQL is running and credentials:', err.message)
    process.exit(1)
  }
})()
