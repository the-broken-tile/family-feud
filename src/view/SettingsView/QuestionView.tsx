import { JSX } from "react"
import { Question } from "../../model/Question"
import { Answer } from "../../model/Answer"
import { AnswersView } from "./AnswersView"
import { Switch } from "../../component/Switch"

type Props = {
  question: Question
}

export function QuestionView({ question }: Props): JSX.Element {
  return (
    <Switch label={question.text}>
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
