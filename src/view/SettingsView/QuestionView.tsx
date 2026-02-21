import { JSX } from "react"
import { Question } from "../../model/Question"
import { Answer } from "../../model/Answer"
import { AnswersView } from "./AnswersView"

type Props = {
  question: Question
}

export function QuestionView({ question }: Props): JSX.Element {
  return (
    <>
      <label htmlFor={`toggle-${question.id}`}>{question.text}</label>
      <input
        type="checkbox"
        className="toggle-answers"
        id={`toggle-${question.id}`}
      />
      <table className="answers">
        <thead>
          <tr>
            <th>Answer</th>
            <th>count</th>
          </tr>
        </thead>
        <tbody>
          {question.answers.map(
            (answer: Answer, key: number): JSX.Element => (
              <tr key={key}>
                <AnswersView answer={answer} />
              </tr>
            ),
          )}
        </tbody>
      </table>
    </>
  )
}
