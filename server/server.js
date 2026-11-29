// Load .env values before using them.
require('dotenv').config()

const express = require('express')
const cors = require('cors')
const mongoose = require('mongoose')
const userRoutes = require('./routers/userRoutes')
const courseRoutes = require('./routers/courseRoutes')

const app = express()

// Middleware runs before routes so the browser can send JSON and cross-origin requests.
app.use(cors({ origin: 'http://localhost:5173' }))
app.use(express.json())

app.get('/', (req, res) => res.send('Student Portal API is running'))
app.get('/about', (req, res) => res.send('MCA Semester 1 Student Portal'))
app.get('/api', (req, res) => res.json({ message: 'Welcome to the Student Portal API' }))

app.use('/api/users', userRoutes)
app.use('/api/courses', courseRoutes)

// Start listening only after MongoDB connects.
async function startServer() {
  try {
    await mongoose.connect(process.env.MONGO_URI)
    console.log('MongoDB connected')
    const port = process.env.PORT || 2020
    app.listen(port, () => console.log(`Server running at http://localhost:${port}`))
  } catch (error) {
    console.error('Could not start server:', error.message)
    process.exit(1)
  }
}

startServer()
