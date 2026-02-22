import { ChangeEvent, InputEvent, JSX, useState } from "react"
import { useNavigate } from "react-router"
import { questionParser, storage } from "@/container"
import { Question, QuestionDifficulty } from "@/model"
import { VoidFunction } from "@/types"
import "./questions.css"
import { DifficultySelect } from "@/component/DifficultySelect"

export function ImportQuestion(): JSX.Element {
  const [answers, setAnswers] = useState<string>("")
  const [question, setQuestion] = useState<string>("")
  const [difficulty, setDifficulty] = useState<QuestionDifficulty>(
    QuestionDifficulty.Easy,
  )
  const navigate = useNavigate()

  const handleAnswersInput = (e: InputEvent<HTMLTextAreaElement>): void => {
    setAnswers(e.currentTarget.value)
  }

  const handleQuestionChange = (e: InputEvent<HTMLInputElement>): void => {
    setQuestion(e.currentTarget.value)
  }

  const handleDifficultyChange = (newDifficulty: QuestionDifficulty): void => {
    setDifficulty(newDifficulty)
  }

  const handleSubmit: VoidFunction = (): void => {
    const questionEntity: Question = questionParser.parse(
      question,
      difficulty,
      answers,
    )
    storage.persist(questionEntity)
    navigate("/settings/questions")
  }

  return (
    <form id="import-questions-form" onSubmit={handleSubmit}>
      <label htmlFor="question">Question</label>
      <input id="question" value={question} onInput={handleQuestionChange} />
      <label htmlFor="difficulty">Difficulty</label>
      <DifficultySelect value={difficulty} onChange={handleDifficultyChange} />
      <textarea value={answers} onInput={handleAnswersInput} />
      <button type="submit">Save</button>
    </form>
  )
}
