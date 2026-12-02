
import { useState } from "react"
import { books } from "./data/books"
import { emit } from "./lib/eventBus"

import Header from "./components/Header"
import Footer from "./components/Footer"
import FilterBar from "./components/FilterBar"
import BookGrid from "./components/BookGrid"
import LoanPanel from "./components/LoanPanel"
import ReservationForm from "./components/ReservationForm"
import ActivityPanel from "./components/ActivityPanel"

export default function App() {
  const [activeGenre, setActiveGenre] = useState("Todos")
  const [loans, setLoans] = useState([])
  const [darkMode, setDarkMode] = useState(false)

  const filteredBooks = activeGenre === "Todos"
    ? books
    : books.filter(book => book.genre === activeGenre)

    // Atualiza o gênero selecionado e registra a atividade.
  function changeGenre(genre) {
    setActiveGenre(genre)
    emit(`Filtro aplicado: ${genre}`)
  }

  // Realiza o empréstimo sem permitir livros duplicados ou indisponíveis.
  function borrowBook(book) {
    if (!book.available || loans.some(loan => loan.id === book.id)) {
      return
    }

    setLoans(previous =>
      previous.some(loan => loan.id === book.id)
        ? previous
        : [...previous, book]
    )

    emit(`Livro emprestado: ${book.title}`)
  }
// Remove o livro da lista de empréstimos de forma imutável.
  function returnBook(id) {
    const book = loans.find(loan => loan.id === id)

    if (!book) return

    setLoans(previous =>
      previous.filter(loan => loan.id !== id)
    )

    emit(`Livro devolvido: ${book.title}`)
  }

  // Registra o evento de reserva por e-mail.
  function reserveBook(email) {
    emit(`Reserva enviada para: ${email}`)
  }

  // Alterna entre o tema claro e o tema escuro.
  function toggleTheme() {
    setDarkMode(previous => !previous)
  }

  return (
    <div className={darkMode ? "dark" : ""}>
      <div className="min-h-screen bg-purple-50 text-slate-900 dark:bg-slate-950 dark:text-white">

        <Header
          loanCount={loans.length}
          darkMode={darkMode}
          toggleTheme={toggleTheme}
        />

        <main className="max-w-7xl mx-auto p-4 sm:p-6">

          <FilterBar
            activeGenre={activeGenre}
            onGenreChange={changeGenre}
          />

          <BookGrid
            books={filteredBooks}
            loans={loans}
            onLoan={borrowBook}
          />

          <LoanPanel
            loans={loans}
            onReturn={returnBook}
          />

          <ReservationForm onReserve={reserveBook} />

          <ActivityPanel />

        </main>

        <Footer />

      </div>
    </div>
  )
}
