import { JSX } from "react"
import { Question, RoundAnswer } from "@/model"
import { NumberBadge } from "@/view/PlayView/NumberBadge"
import { AnswerView } from "@/view/PlayView/AnswerView"

type Props = {
  question: Question
  answers: RoundAnswer[]
}

type Transposed = (RoundAnswer | undefined)[]
const NUMBER_OF_ROWS: number = 4
const NUMBER_OF_COLUMNS: number = 2

export function QuestionView({ question, answers }: Props): JSX.Element {
  const transpose = (a: RoundAnswer[]): Transposed => {
    const result: Transposed = []

    for (let row: number = 0; row < NUMBER_OF_ROWS; row++) {
      for (let col: number = 0; col < NUMBER_OF_COLUMNS; col++) {
        const index: number = col * NUMBER_OF_ROWS + row
        result.push(index < a.length ? a[index] : undefined)
      }
    }

    return result
  }

  const transposed: Transposed = transpose(answers)

  return (
    <div className="question-view">
      {question.text}
      <div className="answers">
        {transposed.map((a, key: number) => (
          <AnswerView answer={a} key={key} />
        ))}
      </div>
    </div>
  )
}
