import { JSX, useEffect, useState } from "react"
import { Answer, Question, QuestionDifficulty } from "@/model"
import { AnswersView } from "./AnswersView"
import { useParams } from "react-router"
import { Loading } from "@/component/Loading"
import { questionRepository, storage } from "@/container"
import { DifficultySelect } from "@/component/DifficultySelect"

export function QuestionView(): JSX.Element {
  const { id } = useParams<{ id: string }>()
  const [question, setQuestion] = useState<Question | null>(null)
  useEffect((): void => {
    if (id === undefined) {
      console.log("no id")
      return
    }

    setQuestion(questionRepository.get(id))
  }, [id])

  if (question === null) {
    return <Loading />
  }

  const handleChangeDifficulty = (newDifficulty: QuestionDifficulty): void => {
    if (question === null) {
      return
    }

    const q: Question = question.setDifficulty(newDifficulty)
    storage.persist(q)
    setQuestion(q)
  }

  const handleAnswerChange = (newAnswer: Answer): void => {
    if (question === null) {
      return
    }

    const { answers } = question
    const i: number = answers.findIndex(a => a._id === newAnswer._id)
    const q: Question = question.setAnswers([
      ...answers.slice(0, i),
      newAnswer,
      ...answers.slice(i + 1),
    ])
    storage.persist(q)
    setQuestion(q)
  }

  return (
    <div>
      <h3>{question.text}</h3>
      <DifficultySelect
        value={question.difficulty}
        onChange={handleChangeDifficulty}
      />
      <table>
        <thead>
          <tr>
            <th>Answer</th>
            <th>Count</th>
            <th>Alternatives</th>
          </tr>
        </thead>
        <tbody>
          {question.answers.map(
            (answer: Answer, key: number): JSX.Element => (
              <tr key={key}>
                <AnswersView answer={answer} onChange={handleAnswerChange} />
              </tr>
            ),
          )}
        </tbody>
      </table>
    </div>
  )
}
