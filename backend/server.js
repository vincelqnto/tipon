const express = require('express')
const mysql = require('mysql2')
const cors = require('cors')

const app = express()
app.use(cors())
app.use(express.json())

// MySQL connection
const db = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: '',
  database: 'money_app'
})

db.connect(err => {
  if (err) {
    console.error('Database error:', err)
  } else {
    console.log('MySQL Connected')
  }
})

// Save money
app.post('/add-money', (req, res) => {
  const raw = req.body && req.body.amount
  const amount = Number(raw)

  console.log('POST /add-money payload:', { raw, amount })

  if (!Number.isFinite(amount) || amount <= 0) {
    return res.status(400).json({ message: 'Invalid amount' })
  }

  let cardType
  if (amount < 20) cardType = 10
  else if (amount < 50) cardType = 20
  else if (amount < 100) cardType = 50
  else cardType = 100

  const sql = 'INSERT INTO cards (card_type, amount) VALUES (?, ?)'

  db.query(sql, [cardType, amount], (err, result) => {
    if (err) {
      console.error('DB insert error:', err && err.sqlMessage ? err.sqlMessage : err)
      return res.status(500).json({ message: 'Error saving data', detail: err && err.code })
    }
    return res.status(201).json({ message: 'Saved successfully', insertedId: result.insertId, cardType })
  })
})

// Get totals
app.get('/totals', (req, res) => {
  const sql = `
    SELECT card_type, SUM(amount) as total
    FROM cards
    GROUP BY card_type
  `

  db.query(sql, (err, result) => {
    if (err) {
      console.error('DB totals error:', err && err.sqlMessage ? err.sqlMessage : err)
      return res.status(500).json({ message: 'Error fetching data' })
    }
    res.json(result)
  })
})

app.get('/health', (req, res) => res.json({ ok: true }))

const PORT = process.env.PORT || 5000
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`)
})
