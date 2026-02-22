import { ChangeEvent, InputEvent, JSX, useState } from "react"
import { useNavigate } from "react-router"
import { questionParser, storage } from "@/container"
import { Question, QuestionDifficulty } from "@/model"
import { VoidFunction } from "@/types"
import "./questions.css"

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

  const handleDifficultyChange = (e: ChangeEvent<HTMLSelectElement>): void => {
    setDifficulty(Number.parseInt(e.currentTarget.value) as QuestionDifficulty)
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
      <select
        id="difficulty"
        value={difficulty}
        onChange={handleDifficultyChange}
      >
        {/* @todo should iterate? */}
        <option value={QuestionDifficulty.Easy}>Easy</option>
        <option value={QuestionDifficulty.Medium}>Medium</option>
        <option value={QuestionDifficulty.Hard}>Hard</option>
      </select>
      <textarea value={answers} onInput={handleAnswersInput} />
      <button type="submit">Save</button>
    </form>
  )
}
