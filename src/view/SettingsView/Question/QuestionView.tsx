import { JSX } from "react"
import { Switch } from "@/component/Switch"
import { Answer, Question, QuestionDifficulty } from "@/model"
import { AnswersView } from "./AnswersView"

type Props = {
  question: Question
}

export function QuestionView({ question }: Props): JSX.Element {
  return (
    <Switch
      label={`${question.text} (${QuestionDifficulty[question.difficulty]})`}
    >
      <div className="answers">
        <table>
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
      </div>
    </Switch>
  )
}
