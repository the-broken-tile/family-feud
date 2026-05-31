import { JSX } from "react"
import { useParams } from "react-router"
import { Answer, Question, Season } from "@/model"
import { seasonQuestionRepository, seasonRepository } from "@/container"
import { useBodyClassName } from "@/hooks"
import "./quesstion-export.css"
import { AnswersView } from "@/view/SettingsView/Question/AnswersView"

export function ExportQuestions(): JSX.Element {
  const { id } = useParams<{ id: string }>()
  const season: Season = seasonRepository.get(id!)
  const questions: Question[] = seasonQuestionRepository.findAllBySeason(season)
  useBodyClassName("question-export")

  return (
    <ul>
      {questions.map(
        (question: Question, key: number): JSX.Element => (
          <li key={key}>
            <div className="header">
              <span>{question._id}</span>
              <b>{question.text}</b>
            </div>
            <table>
              <thead>
                <tr>
                  <th>#</th>
                  <th>Answer</th>
                  <th>Count</th>
                  <th>Alternatives</th>
                </tr>
              </thead>
              <tbody>
                {question.answers.map(
                  (answer: Answer, key: number): JSX.Element => (
                    <tr key={key}>
                      <AnswersView answer={answer} index={key} />
                    </tr>
                  ),
                )}
              </tbody>
            </table>
          </li>
        ),
      )}
    </ul>
  )
}
