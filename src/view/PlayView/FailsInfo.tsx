import { JSX } from "react"

type Props = {
  fails: string[]
  onClick: (word: string) => void
  showWords: boolean
}

export function FailsInfo({ fails, onClick, showWords }: Props): JSX.Element {
  // @todo fourth fail should appear somewhere else.
  // @todo maybe move fails over the active team.
  return (
    <div id="fails">
      {fails.map(
        (s: string, key: number): JSX.Element => (
          <span className="fail" key={key} onClick={(): void => onClick(s)}>
            <span className="cross">❌</span>
            {showWords && s}
          </span>
        ),
      )}{" "}
    </div>
  )
}
