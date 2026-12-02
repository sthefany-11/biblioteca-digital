
import { Button } from "@/components/ui/button"
import { genres } from "../data/books"

export default function FilterBar({ activeGenre, onGenreChange }) {
  return (
    <section className="mb-6">
      <h2 className="text-xl font-bold mb-3">
        Filtrar por gênero
      </h2>

      <div className="flex flex-wrap gap-2">
        {genres.map(genre => (
          <Button
            key={genre}
            aria-pressed={activeGenre === genre}
            onClick={() => onGenreChange(genre)}
            className={
              activeGenre === genre
                ? "bg-purple-700 text-white hover:bg-purple-800"
                : "bg-purple-100 text-purple-900 hover:bg-purple-200 dark:bg-slate-700 dark:text-white"
            }
          >
            {genre}
          </Button>
        ))}
      </div>
    </section>
  )
}
