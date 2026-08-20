import { useState, useEffect } from 'react'
import BookCard from '../components/BookCard'

function BooksPage() {
  const [data, setData] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    fetch('http://localhost:5000/api/v1/books')
      .then((res) => {
        if (!res.ok) {
          throw new Error('Failed to fetch books')
        }
        return res.json()
      })
      .then((result) => {
        setData(result)
        setLoading(false)
      })
      .catch((err) => {
        setError(err.message)
        setLoading(false)
      })
  }, [])

  if (loading) {
    return <p className="page">Loading books...</p>
  }

  if (error) {
    return <p className="page">Error: {error}</p>
  }

  return (
    <div className="page">
      <h1>Books</h1>
      <div className="book-list">
        {data.map((book) => (
          <BookCard
            key={book.isbn}
            title={book.title}
            author={book.author}
            category={book.category}
            available={book.available}
          />
        ))}
      </div>
    </div>
  )
}

export default BooksPage
