
import { Button } from "@/components/ui/button"

export default function Header({ loanCount, darkMode, toggleTheme }) {
  return (
    <header className="bg-purple-900 text-white p-5 dark:bg-slate-900">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">
            Biblioteca Aurora
          </h1>

          <span className="hidden sm:inline text-purple-200">
            Sua próxima história começa aqui.
          </span>
        </div>

        <div className="flex items-center gap-3">
          <span className="font-semibold">
            {`Empréstimos (${loanCount})`}
          </span>

          <Button onClick={toggleTheme} variant="secondary">
            {darkMode ? "☀️ Claro" : "🌙 Escuro"}
          </Button>
        </div>
      </div>
    </header>
  )
}
