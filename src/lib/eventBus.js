
const listeners = new Set()

/** Inscreve uma função para receber eventos. */
export function subscribe(listener) {
  listeners.add(listener)

  return () => {
    listeners.delete(listener)
  }
}

/** Envia um evento para todos os inscritos. */
export function emit(message) {
  listeners.forEach(listener => listener(message))
}
