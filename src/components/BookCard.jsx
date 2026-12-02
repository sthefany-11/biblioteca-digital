
import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { emit } from "../lib/eventBus"

export default function BookCard({ book, borrowed, onLoan }) {
  const { title, author, genre, pages, available } = book

  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState("")

  async function checkAvailability() {
    setLoading(true)
    setResult("")

    const status = await new Promise(resolve => {
      setTimeout(() => {
        resolve(available && !borrowed)
      }, 1000)
    })

    const message = status
      ? "Disponível para empréstimo"
      : "Indisponível no momento"

    setResult(message)
    setLoading(false)

    emit(`Consulta: ${title} - ${message}`)
  }

  return (
    <Card className="group overflow-hidden hover:shadow-xl transition-all dark:bg-slate-800 dark:text-white">
      <CardContent className="p-4 space-y-3">

        <div className="bg-purple-200 dark:bg-purple-900 h-40 rounded-lg flex items-center justify-center overflow-hidden">
          <span className="text-6xl font-bold text-purple-800 dark:text-purple-200 transition-transform group-hover:scale-110">
            {title.charAt(0)}
          </span>
        </div>

        <h2 className="text-xl font-bold">{title}</h2>

        <p>Autor: {author}</p>
        <p>Gênero: {genre}</p>
        <p>Páginas: {pages}</p>

        <p className={available && !borrowed ? "text-green-600" : "text-red-500"}>
          {available && !borrowed ? "Disponível" : "Indisponível"}
        </p>

        <Button
          className="w-full bg-purple-700 text-white hover:bg-purple-800 focus:ring-2 focus:ring-purple-400"
          disabled={!available || borrowed || loading}
          onClick={() => {
            setResult("")
            onLoan(book)
          }}
        >
          {borrowed ? "Emprestado" : available ? "Emprestar" : "Indisponível"}
        </Button>
// Simula uma consulta assíncrona de disponibilidade utilizando Promise e setTimeout.
        <Button
          variant="outline"
          className="w-full"
          disabled={loading}
          onClick={checkAvailability}
        >
          {loading ? "Consultando..." : "Consultar disponibilidade"}
        </Button>

        {result && !borrowed && (
          <p role="status" className="text-sm font-medium">
            {result}
          </p>
        )}

        {result && borrowed && (
          <p role="status" className="text-sm font-medium">
            Indisponível no momento
          </p>
        )}

      </CardContent>
    </Card>
  )
}
