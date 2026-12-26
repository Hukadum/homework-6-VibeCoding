import type { Book } from './types'

const API_URL = '/api/items'

async function extractError(response: Response): Promise<string> {
  try {
    const data = (await response.json()) as { message?: unknown }
    if (typeof data.message === 'string') {
      return data.message
    }
  } catch {
    // ignore body parse errors
  }
  return `Ошибка сервера (${response.status})`
}

export async function fetchBooks(): Promise<Book[]> {
  let response: Response
  try {
    response = await fetch(API_URL)
  } catch {
    throw new Error('Не удалось подключиться к серверу')
  }

  if (!response.ok) {
    throw new Error(await extractError(response))
  }

  return (await response.json()) as Book[]
}

export async function createBook(title: string, author: string): Promise<Book> {
  let response: Response
  try {
    response = await fetch(API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title, author }),
    })
  } catch {
    throw new Error('Не удалось подключиться к серверу')
  }

  if (!response.ok) {
    throw new Error(await extractError(response))
  }

  return (await response.json()) as Book
}
