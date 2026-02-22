import { InputEvent, JSX, useState } from "react"
import { QuestionDifficulty, Season } from "@/model"
import { VoidFunction } from "@/types"
import { RoundDefinition } from "@/model/RoundDefinition"
import { storage, ValidationError, validator } from "@/container"
import { Errors } from "@/component/Errors"
import { useNavigate } from "react-router"
import { RoundDefinitionEditTable } from "@/view/SettingsView/Season/RoundDefinitionEditTable"

export function CreateSeasonView(): JSX.Element {
  const [newSeasonName, setNewSeasonName] = useState<string>("")
  const [errors, setErrors] = useState<ValidationError[]>([])
  const [roundDefinitions, setRoundDefinitions] = useState<RoundDefinition[]>([
    RoundDefinition.initial(QuestionDifficulty.Easy, 8, 1),
    RoundDefinition.initial(QuestionDifficulty.Medium, 6, 1),
    RoundDefinition.initial(QuestionDifficulty.Hard, 5, 2),
  ])
  const navigate = useNavigate()

  const handleUpdateNewSeasonName = (e: InputEvent<HTMLInputElement>): void => {
    setNewSeasonName(e.currentTarget.value)
  }

  const handleRoundUpdate = (definition: RoundDefinition): void => {
    setRoundDefinitions((prev: RoundDefinition[]): RoundDefinition[] => {
      const i: number = prev.findIndex(
        (r: RoundDefinition): boolean => r._id === definition._id,
      )

      return [...prev.slice(0, i), definition, ...prev.slice(i + 1)]
    })
  }

  const handleDeleteRound = (definition: RoundDefinition): void => {
    setRoundDefinitions((prev: RoundDefinition[]): RoundDefinition[] =>
      prev.filter((r: RoundDefinition): boolean => r._id !== definition._id),
    )
  }

  const handleSubmit: VoidFunction = (): void => {
    const season: Season = new Season(newSeasonName)
    const e: ValidationError[] = [
      ...validator.validate(season),
      ...validator.validate(roundDefinitions),
    ]
    setErrors(e)

    if (e.length > 0) {
      return
    }

    storage.persist(season)
    storage.persist(roundDefinitions)
    storage.addMany(season, roundDefinitions)
    navigate("/settings/seasons")
  }

  const handleAddRound: VoidFunction = (): void => {
    setRoundDefinitions((prev: RoundDefinition[]): RoundDefinition[] => [
      ...prev,
      RoundDefinition.initial(),
    ])
  }

  return (
    <form className="season-edit-form" onSubmit={handleSubmit}>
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
        <RoundDefinitionEditTable
          roundDefinitions={roundDefinitions}
          onChange={handleRoundUpdate}
          onDelete={handleDeleteRound}
        />
      </section>
      <section>
        <button type="submit">Create new season</button>
        <button type="button" onClick={handleAddRound}>
          Add round
        </button>
      </section>
      <Errors errors={errors} />
    </form>
  )
}
