import { InputEvent, JSX, useState } from "react"
import { QuestionDifficulty, Season } from "@/model"
import { VoidFunction } from "@/types"
import { RoundDefinition } from "@/model/RoundDefinition"
import { RoundDefinitionForm } from "@/view/SettingsView/Season/RoundDefinitionForm"
import { ValidationError, validator } from "@/container"
import { Errors } from "@/component/Errors"

type Props = {
  onSubmit: (season: Season) => void
  onCancel: () => void
}

const initialRoundDefinition = () =>
  new RoundDefinition(QuestionDifficulty.Easy, 5, 1)

export function CreateSeasonForm({ onSubmit, onCancel }: Props): JSX.Element {
  const [newSeasonName, setNewSeasonName] = useState<string>("")
  const [errors, setErrors] = useState<ValidationError[]>([])
  const [roundDefinitions, setRoundDefinitions] = useState<RoundDefinition[]>([
    initialRoundDefinition(),
    initialRoundDefinition(),
    initialRoundDefinition(),
  ])
  const handleUpdateNewSeasonName = (e: InputEvent<HTMLInputElement>): void => {
    setNewSeasonName(e.currentTarget.value)
  }

  const handleRoundUpdate = (round: RoundDefinition): void => {
    setRoundDefinitions((prev: RoundDefinition[]): RoundDefinition[] => {
      const i: number = prev.findIndex(
        (r: RoundDefinition): boolean => r.id === round.id,
      )

      return [...prev.slice(0, i), round, ...prev.slice(i + 1)]
    })
  }

  const handleDeleteRound = (round: RoundDefinition): void => {
    setRoundDefinitions((prev: RoundDefinition[]): RoundDefinition[] =>
      prev.filter((r: RoundDefinition): boolean => r.id !== round.id),
    )
  }

  const handleSubmit: VoidFunction = (): void => {
    const season: Season = new Season(newSeasonName, roundDefinitions)
    const e: ValidationError[] = validator.validate(season)
    setErrors(e)

    if (e.length > 0) {
      return
    }
    onSubmit(season)
  }

  const handleAddRound: VoidFunction = (): void => {
    setRoundDefinitions((prev: RoundDefinition[]): RoundDefinition[] => [
      ...prev,
      initialRoundDefinition(),
    ])
  }

  return (
    <form id="new-season-form" onSubmit={handleSubmit}>
      <section>
        <label htmlFor="season-name">Season name</label>
        <input
          id="season-name"
          value={newSeasonName}
          onInput={handleUpdateNewSeasonName}
          required={true}
        />
      </section>
      <div>Rounds</div>
      <section>
        <table>
          <thead>
            <tr>
              <th>Difficulty</th>
              <th>Number answers</th>
              <th>Score multiplier</th>
              <th>&nbsp;</th>
            </tr>
          </thead>
          <tbody>
            {roundDefinitions.map(
              (definition: RoundDefinition, key: number): JSX.Element => (
                <RoundDefinitionForm
                  key={key}
                  definition={definition}
                  onChange={handleRoundUpdate}
                  onDelete={key === 0 ? undefined : handleDeleteRound}
                />
              ),
            )}
          </tbody>
        </table>
      </section>
      <section>
        <button type="submit">Create new season</button>
        <button type="button" onClick={handleAddRound}>
          Add round
        </button>
        <button type="button" onClick={onCancel}>
          ╳
        </button>
      </section>
      <Errors errors={errors} />
    </form>
  )
}
