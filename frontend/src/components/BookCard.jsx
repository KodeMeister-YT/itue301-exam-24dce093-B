function BookCard({ title, author, category, available }) {
  return (
    <div className={available ? 'book-card available' : 'book-card unavailable'}>
      <h3>{title}</h3>
      <p>Author: {author}</p>
      <p>Category: {category}</p>
      <p>{available === true ? 'Available' : 'Not Available'}</p>
    </div>
  )
}

export default BookCard
