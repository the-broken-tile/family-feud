import { InputEvent, JSX, useState } from "react"
import { questionParser, storage } from "../../container"
import { Question } from "../../model/Question"

export function ImportQuestion(): JSX.Element {
  const [answers, setAnswers] = useState<string>("")
  const [question, setQuestion] = useState<string>("")
  const handleAnswersInput = (e: InputEvent<HTMLTextAreaElement>): void => {
    setAnswers(e.currentTarget.value)
  }

  const handleQuestionChange = (e: InputEvent<HTMLInputElement>): void => {
    setQuestion(e.currentTarget.value)
  }

  const handleSubmit = (): void => {
    const questionEntity: Question = questionParser.parse(question, answers)
    storage.persist(questionEntity)
  }

  return (
    <form onSubmit={handleSubmit}>
      <input id="question" value={question} onInput={handleQuestionChange} />
      <textarea id="answers" value={answers} onInput={handleAnswersInput} />
      <button type="submit">Save</button>
    </form>
  )
}
