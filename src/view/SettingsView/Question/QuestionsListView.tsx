import { JSX, useEffect, useState } from "react"
import { Question, QuestionDifficulty } from "@/model"
import { questionRepository } from "@/container"
import { Link } from "react-router"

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
            <Link to={`/settings/questions/${question._id}`}>
              ({QuestionDifficulty[question.difficulty]}) {question.text}
            </Link>
          </li>
        ),
      )}
    </ul>
  )
}
