import { JSX } from "react"

type Props = {
  fails: string[]
  onClick: (word: string) => void
  showWords: boolean
}

const MAX = 3

export function FailsInfo({ fails, onClick, showWords }: Props): JSX.Element {
  const fillFails = (): (string | undefined)[] => {
    const r: (string | undefined)[] = []
    for (let i: number = 0; i < MAX; i++) {
      r.push(fails[i] ?? undefined)
    }

    return r
  }
  const filledFails: (string | undefined)[] = fillFails()

  const handleClick = (word: string | undefined): void => {
    if (word === undefined) {
      return
    }

    onClick(word)
  }

  return (
    <div id="fails">
      {filledFails.map(
        (s: string | undefined, key: number): JSX.Element => (
          <span
            className={`fail ${s !== undefined ? "failed" : ""}`}
            key={key}
            onClick={(): void => handleClick(s)}
          >
            <span className="cross">❌</span>
            {showWords && s}
          </span>
        ),
      )}{" "}
    </div>
  )
}
