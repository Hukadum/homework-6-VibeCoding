import { useState, type FormEvent } from 'react'

interface BookFormProps {
  onAdd: (title: string, author: string) => Promise<void>
}

function BookForm({ onAdd }: BookFormProps) {
  const [title, setTitle] = useState('')
  const [author, setAuthor] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [submitting, setSubmitting] = useState(false)

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    const trimmedTitle = title.trim()
    const trimmedAuthor = author.trim()

    if (trimmedTitle === '' || trimmedAuthor === '') {
      setError('Заполните оба поля: название и автор.')
      return
    }

    setError(null)
    setSubmitting(true)

    try {
      await onAdd(trimmedTitle, trimmedAuthor)
      setTitle('')
      setAuthor('')
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Не удалось добавить книгу')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <form className="book-form" onSubmit={handleSubmit} noValidate>
      <div className="book-form__fields">
        <input
          className="book-form__input"
          type="text"
          placeholder="Название"
          value={title}
          onChange={(event) => setTitle(event.target.value)}
          aria-label="Название"
        />
        <input
          className="book-form__input"
          type="text"
          placeholder="Автор"
          value={author}
          onChange={(event) => setAuthor(event.target.value)}
          aria-label="Автор"
        />
        <button className="book-form__submit" type="submit" disabled={submitting}>
          {submitting ? 'Добавление…' : 'Добавить'}
        </button>
      </div>
      {error && <p className="book-form__error">{error}</p>}
    </form>
  )
}

export default BookForm
