import { ChangeEvent, JSX } from "react"
import { QuestionDifficulty } from "@/model"

type Props = {
  value: QuestionDifficulty
  onChange: (question: QuestionDifficulty) => void
}

export function DifficultySelect({ value, onChange }: Props): JSX.Element {
  const handleChange = (e: ChangeEvent<HTMLSelectElement>): void => {
    onChange(Number.parseInt(e.currentTarget.value) as QuestionDifficulty)
  }

  return (
    <select id="difficulty" value={value} onChange={handleChange}>
      {/* @todo should iterate? */}
      <option value={QuestionDifficulty.Easy}>Easy</option>
      <option value={QuestionDifficulty.Medium}>Medium</option>
      <option value={QuestionDifficulty.Hard}>Hard</option>
    </select>
  )
}
