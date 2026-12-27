const express = require('express')
const cors = require('cors')

const app = express()

app.use(cors())
app.use(express.json())

app.get('/', (req, res) => {
  res.send('VAIORA Backend is Running!')
})

const PORT = 5000

app.post('/api/login', (req, res) => {
  const { email, password } = req.body

  if (
    email === 'admin@vaiora.com' &&
    password === 'vaiora123'
  ) {
    return res.status(200).json({
      success: true,
      message: 'Login successful!'
    })
  }

  return res.status(401).json({
    success: false,
    message: 'Invalid email or password'
  })
})




app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`)
})