import { InputEvent, JSX, useState } from "react"
import { useNavigate } from "react-router"
import { questionParser, storage } from "@/container"
import { Question, QuestionDifficulty } from "@/model"
import { VoidFunction } from "@/types"

export function ImportQuestion(): JSX.Element {
  const [answers, setAnswers] = useState<string>("")
  const [question, setQuestion] = useState<string>("")
  const navigate = useNavigate()

  const handleAnswersInput = (e: InputEvent<HTMLTextAreaElement>): void => {
    setAnswers(e.currentTarget.value)
  }

  const handleQuestionChange = (e: InputEvent<HTMLInputElement>): void => {
    setQuestion(e.currentTarget.value)
  }

  const handleSubmit: VoidFunction = (): void => {
    const questionEntity: Question = questionParser.parse(
      question,
      QuestionDifficulty.Easy,
      answers,
    )
    storage.persist(questionEntity)
    navigate("/settings/questions")
  }

  return (
    <form onSubmit={handleSubmit}>
      <input id="question" value={question} onInput={handleQuestionChange} />
      <textarea id="answers" value={answers} onInput={handleAnswersInput} />
      <button type="submit">Save</button>
    </form>
  )
}
