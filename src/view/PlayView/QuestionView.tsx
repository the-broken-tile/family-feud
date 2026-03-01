import { JSX } from "react"

type Props = {
  question: string
  visible: boolean
  onClick: () => void
}

export function QuestionView({
  question,
  visible,
  onClick,
}: Props): JSX.Element {
  return (
    <div
      className={`question-view ${visible ? "visible" : ""}`}
      onClick={onClick}
    >
      {question}
    </div>
  )
}
