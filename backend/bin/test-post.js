const http = require('http')

const payload = JSON.stringify({ amount: 7 })

const opts = {
  hostname: 'localhost',
  port: 5000,
  path: '/add-money',
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'Content-Length': Buffer.byteLength(payload)
  }
}

const req = http.request(opts, res => {
  let body = ''
  res.on('data', d => body += d)
  res.on('end', () => {
    console.log('STATUS', res.statusCode)
    try { console.log('BODY', JSON.parse(body)) } catch(e) { console.log('BODY', body) }
  })
})

req.on('error', err => { console.error('REQUEST ERROR', err.message) })
req.write(payload)
req.end()
