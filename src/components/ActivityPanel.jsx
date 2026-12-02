
import { useState, useEffect } from "react"
import { subscribe } from "../lib/eventBus"
import { Card, CardContent } from "@/components/ui/card"

export default function ActivityPanel() {
  const [activities, setActivities] = useState([])

  // Inscreve o componente no Event Bus e remove a inscrição ao desmontar.
  useEffect(() => {
    const unsubscribe = subscribe(message => {
      setActivities(previous => [
        message,
        ...previous
      ].slice(0, 5))
    })

    return unsubscribe
  }, [])

  return (
    <section className="my-8">
      <h2 className="text-2xl font-bold mb-4">
        Atividade recente
      </h2>

      <Card className="dark:bg-slate-800 dark:text-white">
        <CardContent className="p-5">
          {activities.length === 0 ? (
            <p>Nenhuma atividade registrada.</p>
          ) : (
            <ul className="space-y-3">
              {activities.map((activity, index) => (
                <li
                  key={index}
                  className="border-l-4 border-purple-500 pl-3 py-2"
                >
                  {activity}
                </li>
              ))}
            </ul>
          )}
        </CardContent>
      </Card>
    </section>
  )
}
