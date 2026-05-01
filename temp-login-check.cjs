const http = require('http')
const data = JSON.stringify({ email: 'admin@university.com', password: 'admin123', role: 'admin' })
const req = http.request(
  {
    hostname: 'localhost',
    port: 4000,
    path: '/api/auth/login',
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Content-Length': Buffer.byteLength(data),
    },
  },
  (res) => {
    console.log('status', res.statusCode)
    let body = ''
    res.on('data', (chunk) => {
      body += chunk
    })
    res.on('end', () => {
      console.log('body', body)
    })
  }
)
req.on('error', (e) => {
  console.error('err', e.message)
})
req.write(data)
req.end()
