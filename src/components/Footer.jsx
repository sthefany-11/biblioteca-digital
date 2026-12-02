
export default function Footer() {
  return (
    <footer className="bg-purple-900 text-white p-6 dark:bg-slate-900">
      <div className="flex flex-col gap-6 justify-between sm:flex-row">
        <div>
          <h2 className="font-bold text-lg">
            Biblioteca Aurora
          </h2>
          <p>Conhecimento para todos.</p>
        </div>

        <div>
          <h2 className="font-bold">
            Horário de funcionamento
          </h2>
          <p>Segunda a sexta: 8h às 18h</p>
          <p>Sábado: 8h às 12h</p>
        </div>

        <div>
          <h2 className="font-bold">Links úteis</h2>
          <a href="#catalogo" className="block hover:underline">
            Catálogo
          </a>
          <a href="#reservas" className="block hover:underline">
            Reservas
          </a>
        </div>
      </div>

      <p className="text-center text-sm mt-6">
        © 2026 Biblioteca Aurora
      </p>
    </footer>
  )
}
