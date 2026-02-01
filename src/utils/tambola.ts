// src/utils/tambola.ts

export const COL_RANGES: number[][] = [
  Array.from({ length: 9 }, (_, i) => i + 1),
  Array.from({ length: 10 }, (_, i) => i + 10),
  Array.from({ length: 10 }, (_, i) => i + 20),
  Array.from({ length: 10 }, (_, i) => i + 30),
  Array.from({ length: 10 }, (_, i) => i + 40),
  Array.from({ length: 10 }, (_, i) => i + 50),
  Array.from({ length: 10 }, (_, i) => i + 60),
  Array.from({ length: 10 }, (_, i) => i + 70),
  Array.from({ length: 11 }, (_, i) => i + 80),
]

export type Ticket = (number | "")[][]

function sample<T>(arr: T[], n: number): T[] {
  return [...arr].sort(() => Math.random() - 0.5).slice(0, n)
}

export function generateTicket(
  used: Array<Set<number>>
): Ticket {
  const ticket: Ticket = Array.from({ length: 3 }, () =>
    Array(9).fill("")
  )

  for (let row = 0; row < 3; row++) {
    const cols = sample([...Array(9).keys()], 5)

    for (const col of cols) {
      const available = COL_RANGES[col].filter(
        n => !used[col].has(n)
      )
      if (!available.length) continue

      const num =
        available[Math.floor(Math.random() * available.length)]

      used[col].add(num)
      ticket[row][col] = num
    }
  }

  return ticket
}

export function generateSide(
  ticketsPerSide: number
): Ticket[] {
  const used = Array.from(
    { length: 9 },
    () => new Set<number>()
  )

  return Array.from(
    { length: ticketsPerSide },
    () => generateTicket(used)
  )
}

export function generatePage(
  ticketsPerSide: number
) {
  return {
    left: generateSide(ticketsPerSide),
    right: generateSide(ticketsPerSide),
  }
}
