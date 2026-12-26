import { useCallback, useEffect, useMemo, useState } from 'react'
import BookForm from './BookForm'
import BookList from './BookList'
import { createBook, fetchBooks } from './api'
import type { Book } from './types'
import './App.css'

function App() {
  const [books, setBooks] = useState<Book[]>([])
  const [query, setQuery] = useState('')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const loadBooks = useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      const data = await fetchBooks()
      setBooks(data)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Не удалось загрузить книги')
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    void loadBooks()
  }, [loadBooks])

  const handleAdd = useCallback(async (title: string, author: string) => {
    const book = await createBook(title, author)
    setBooks((prev) => [...prev, book])
    setError(null)
  }, [])

  const filteredBooks = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase()
    if (normalizedQuery === '') {
      return books
    }
    return books.filter(
      (book) =>
        book.title.toLowerCase().includes(normalizedQuery) ||
        book.author.toLowerCase().includes(normalizedQuery),
    )
  }, [books, query])

  return (
    <main className="tracker">
      <h1 className="tracker__title">Трекер книг</h1>
      <BookForm onAdd={handleAdd} />
      {!loading && !error && books.length > 0 && (
        <div className="book-search">
          <input
            className="book-search__input"
            type="search"
            placeholder="Поиск по названию или автору"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            aria-label="Поиск книг"
          />
          <p className="book-search__counter">
            Показано: {filteredBooks.length} из {books.length}
          </p>
        </div>
      )}
      <BookList
        books={filteredBooks}
        loading={loading}
        error={error}
        emptyMessage={
          books.length > 0 ? 'Ничего не найдено. Измените запрос.' : undefined
        }
      />
    </main>
  )
}

export default App
