import { useState } from 'react'

function BorrowPage() {
  const [formData, setFormData] = useState({
    memberName: '',
    bookTitle: '',
    borrowDate: '',
    returnDate: '',
  })

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    console.log('Borrow form submitted:', formData)
  }

  return (
    <div className="page">
      <h1>Borrow a Book</h1>
      <form className="borrow-form" onSubmit={handleSubmit}>
        <label>Member Name</label>
        <input
          type="text"
          name="memberName"
          value={formData.memberName}
          onChange={handleChange}
        />

        <label>Book Title</label>
        <input
          type="text"
          name="bookTitle"
          value={formData.bookTitle}
          onChange={handleChange}
        />

        <label>Borrow Date</label>
        <input
          type="date"
          name="borrowDate"
          value={formData.borrowDate}
          onChange={handleChange}
        />

        <label>Return Date</label>
        <input
          type="date"
          name="returnDate"
          value={formData.returnDate}
          onChange={handleChange}
        />

        <button type="submit">Submit</button>
      </form>

      <div className="borrow-preview">
        <p>Member: {formData.memberName}</p>
        <p>Book: {formData.bookTitle}</p>
      </div>
    </div>
  )
}

export default BorrowPage
