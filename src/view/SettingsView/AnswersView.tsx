import { JSX } from "react"
import { Answer } from "../../model/Answer"

type Props = {
  answer: Answer
}

export function AnswersView({ answer }: Props): JSX.Element {
  return (
    <>
      <td>{answer.text}</td>
      <td>{answer.count}</td>
    </>
  )
}
