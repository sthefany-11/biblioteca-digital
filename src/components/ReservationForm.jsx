
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

export default function ReservationForm({ onReserve }) {
  const [email, setEmail] = useState("")
  const [error, setError] = useState("")
  const [success, setSuccess] = useState("")

  function handleSubmit(event) {
    event.preventDefault()

    const cleanEmail = email.trim()

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      setError("Digite seu e-mail para continuar.")
      setSuccess("")
      return
    }

    setError("")
    setSuccess("Reserva realizada com sucesso!")
    onReserve(cleanEmail)
    setEmail("")
  }

  return (
    <section id="reservas" className="my-8 rounded-xl bg-purple-100 p-6 dark:bg-slate-800">

      <h2 className="text-2xl font-bold mb-2">
        Reserva por e-mail
      </h2>

      <p className="mb-4">
        Informe seu e-mail para realizar uma reserva.
      </p>

      <form onSubmit={handleSubmit} noValidate className="space-y-4">

        <label htmlFor="email">Seu e-mail</label>

        <Input
          id="email"
          type="email"
          placeholder="exemplo@email.com"
          value={email}
          onChange={event => {
            setEmail(event.target.value)
            setError("")
            setSuccess("")
          }}
          className="bg-white hover:border-purple-400 focus:ring-2 focus:ring-purple-500 dark:bg-slate-700"
        />

        {error && (
          <p role="alert" className="text-red-600 dark:text-red-400">
            {error}
          </p>
        )}

        {success && (
          <p role="status" className="text-green-700 dark:text-green-400">
            {success}
          </p>
        )}

        <Button
          type="submit"
          className="bg-purple-700 text-white hover:bg-purple-800"
        >
          Reservar
        </Button>

      </form>
    </section>
  )
}
