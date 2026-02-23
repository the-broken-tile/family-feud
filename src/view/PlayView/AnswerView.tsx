import { JSX } from "react"
import { RoundAnswer } from "@/model"
import { NumberBadge } from "@/view/PlayView/NumberBadge"

type Props = {
  answer: RoundAnswer | undefined
}

export function AnswerView({ answer }: Props): JSX.Element {
  if (answer === undefined) {
    return <button className="answer" />
  }
  return (
    <button className="answer">
      {/*if revealed ...*/}
      {answer.revealed ? answer.answer : <NumberBadge number={answer.number} />}
    </button>
  )
}
