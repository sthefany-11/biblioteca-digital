
import BookCard from "./BookCard"

export default function BookGrid({ books, loans, onLoan }) {
  return (
    <section id="catalogo">
      <h2 className="text-2xl font-bold mb-4">
        Catálogo de livros
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {books.map(book => (
          <BookCard
            key={book.id}
            book={book}
            borrowed={loans.some(loan => loan.id === book.id)}
            onLoan={onLoan}
          />
        ))}
      </div>
    </section>
  )
}
