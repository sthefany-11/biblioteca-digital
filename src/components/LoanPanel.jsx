
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"

export default function LoanPanel({ loans, onReturn }) {
  return (
    <section className="my-8">
      <h2 className="text-2xl font-bold mb-4">
        Meus empréstimos
      </h2>

      <Card className="dark:bg-slate-800 dark:text-white">
        <CardContent className="p-5">

          {loans.length === 0 ? (
            <p>Nenhum livro emprestado no momento.</p>
          ) : (
            <div className="space-y-4">
              {loans.map(book => (
                <div
                  key={book.id}
                  className="flex flex-wrap items-center justify-between gap-3 border-b pb-3"
                >
                  <div>
                    <h3 className="font-bold">{book.title}</h3>
                    <p className="text-sm">{book.author}</p>
                  </div>

                  <Button
                    className="bg-purple-700 text-white hover:bg-purple-800"
                    onClick={() => onReturn(book.id)}
                  >
                    Devolver
                  </Button>
                </div>
              ))}
            </div>
          )}

        </CardContent>
      </Card>
    </section>
  )
}
