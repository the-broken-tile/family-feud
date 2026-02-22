import { InputEvent, JSX, useState } from "react"
import { RoundDefinition } from "@/model/RoundDefinition"
import { QuestionDifficulty } from "@/model"
import { DifficultySelect } from "@/component/DifficultySelect"
import config from "@/config.json"

type Props = {
  definition: RoundDefinition
  onChange: (definition: RoundDefinition) => void
  onDelete?: (definition: RoundDefinition) => void
}

export function RoundDefinitionForm({
  definition,
  onChange,
  onDelete,
}: Props): JSX.Element {
  const [difficulty, setDifficulty] = useState<QuestionDifficulty>(
    definition.difficulty,
  )
  const [answersCount, setAnswersCount] = useState(definition.answersCount)
  const [scoreMultiplier, setScoreMultiplier] = useState(
    definition.scoreMultiplier,
  )

  const handleDelete: VoidFunction = (): void => {
    onDelete && onDelete(definition)
  }

  const handleDifficultyChange = (newDifficulty: QuestionDifficulty): void => {
    onChange(definition.setDifficulty(newDifficulty))
    setDifficulty(newDifficulty)
  }

  const handleAnswersCountChange = (e: InputEvent<HTMLInputElement>): void => {
    const newCount: number = Number.parseInt(e.currentTarget.value)
    onChange(definition.setAnswersCount(newCount))
    setAnswersCount(newCount)
  }

  const handleScoreMultiplierChange = (
    e: InputEvent<HTMLInputElement>,
  ): void => {
    const newMultiplier: number = Number.parseInt(e.currentTarget.value)
    onChange(definition.setScoreMultiplier(newMultiplier))
    setScoreMultiplier(newMultiplier)
  }

  return (
    <tr>
      <td>
        <DifficultySelect
          value={difficulty}
          onChange={handleDifficultyChange}
        />
      </td>
      <td>
        <input
          type="number"
          min={config.round.minAnswers}
          step={1}
          max={config.round.maxAnswers}
          value={answersCount}
          onInput={handleAnswersCountChange}
        />
      </td>
      <td>
        <input
          type="number"
          min={config.round.minMultiplier}
          step={1}
          max={config.round.maxMultiplier}
          value={scoreMultiplier}
          onInput={handleScoreMultiplierChange}
        />
      </td>
      <td>
        {onDelete !== undefined && (
          <button type="button" onClick={handleDelete}>
            ❌
          </button>
        )}
      </td>
    </tr>
  )
}
