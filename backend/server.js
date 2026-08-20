const express = require('express')
const mongoose = require('mongoose')
const dns = require('dns')
require('dotenv').config()

dns.setServers(['8.8.8.8', '1.1.1.1'])

const Book = require('./models/Book')
const Member = require('./models/Member')

const app = express()
const PORT = 5000

app.use(express.json())

app.use((req, res, next) => {
  res.header('Access-Control-Allow-Origin', '*')
  res.header('Access-Control-Allow-Methods', 'GET, POST')
  res.header('Access-Control-Allow-Headers', 'Content-Type')
  next()
})

const requestLogger = (req, res, next) => {
  console.log(`[${req.method}] ${req.path} [${new Date().toISOString()}]`)
  next()
}
app.use(requestLogger)

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log('MongoDB connected'))
  .catch((err) => console.log('MongoDB connection error:', err.message))

const books = [
  { title: 'The Alchemist', author: 'Paulo Coelho', category: 'Fiction', isbn: '001', available: true },
  { title: 'Clean Code', author: 'Robert C. Martin', category: 'Technology', isbn: '002', available: false },
  { title: 'Wings of Fire', author: 'A.P.J. Abdul Kalam', category: 'Biography', isbn: '003', available: true },
  { title: 'Atomic Habits', author: 'James Clear', category: 'Self Help', isbn: '004', available: false },
]

const borrowings = []

app.get('/api/v1/books', (req, res) => {
  res.status(200).json(books)
})

app.get('/api/v1/borrowings', (req, res) => {
  res.status(200).json(borrowings)
})

app.post('/api/v1/borrowings', (req, res) => {
  const newBorrowing = req.body
  borrowings.push(newBorrowing)
  res.status(201).json(newBorrowing)
})

app.post('/api/v1/db/books', async (req, res) => {
  try {
    const book = new Book(req.body)
    const savedBook = await book.save()
    res.status(201).json(savedBook)
  } catch (err) {
    res.status(400).json({ error: 'Validation failed', message: err.message })
  }
})

app.post('/api/v1/db/members', async (req, res) => {
  try {
    const member = new Member(req.body)
    const savedMember = await member.save()
    res.status(201).json(savedMember)
  } catch (err) {
    res.status(400).json({ error: 'Validation failed', message: err.message })
  }
})

app.use((err, req, res, next) => {
  console.log(err.stack)
  res.status(500).json({ error: 'Something went wrong' })
})

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`)
})
