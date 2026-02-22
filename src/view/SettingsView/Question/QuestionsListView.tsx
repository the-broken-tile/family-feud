import { JSX, useEffect, useState } from "react"
import { Question } from "@/model"
import { QuestionView } from "@/view/SettingsView/Question/QuestionView"
import { questionRepository } from "@/container"

export function QuestionsListView(): JSX.Element {
  const [questions, setQuestions] = useState<Question[]>([])

  useEffect((): void => {
    setQuestions(questionRepository.findAll())
  }, [])

  return (
    <ul className="questions">
      {questions.map(
        (question: Question, key: number): JSX.Element => (
          <li key={key}>
            <QuestionView question={question} />
          </li>
        ),
      )}
    </ul>
  )
}
