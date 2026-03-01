import { JSX } from "react"
import { RoundAnswer } from "@/model"
import { NumberBadge } from "@/view/PlayView/NumberBadge"

type Props = {
  answer: RoundAnswer | undefined
  onClick: () => void
}

export function AnswerView({ answer, onClick }: Props): JSX.Element {
  if (answer === undefined) {
    return <button className="answer" />
  }
  return (
    <button
      className={`answer ${answer.revealed ? "revealed" : ""}`}
      onClick={onClick}
    >
      {answer.revealed ?
        <>
          <span className="answer-text">{answer.answer}</span>
          <span>{answer.count}</span>
        </>
      : <NumberBadge number={answer.number} />}
    </button>
  )
}
