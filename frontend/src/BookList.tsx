import type { Book } from './types'

interface BookListProps {
  books: Book[]
  loading: boolean
  error: string | null
  emptyMessage?: string
}

function BookList({ books, loading, error, emptyMessage }: BookListProps) {
  if (loading) {
    return <p className="book-list__state">Загрузка книг…</p>
  }

  if (error) {
    return <p className="book-list__state book-list__state--error">{error}</p>
  }

  if (books.length === 0) {
    return (
      <p className="book-list__state">
        {emptyMessage ?? 'Пока нет книг. Добавьте первую!'}
      </p>
    )
  }

  return (
    <ul className="book-list">
      {books.map((book) => (
        <li className="book-list__item" key={book.id}>
          <span className="book-list__title">{book.title}</span>
          <span className="book-list__author">{book.author}</span>
        </li>
      ))}
    </ul>
  )
}

export default BookList
