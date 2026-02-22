import { JSX, useEffect, useState } from "react"
import { Question } from "@/model/Question"
import { questionRepository } from "@/container"
import { QuestionView } from "./QuestionView"
import "./questions.css"

export function AllQuestions(): JSX.Element {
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
