import { InputEvent, JSX, useState } from "react"
import { Season } from "@/model"
import { VoidFunction } from "@/types"

type SeasonFunction = (season: Season) => void

type Props = {
  season: Season
  onDelete: SeasonFunction
  onUpdate: SeasonFunction
}

export function UpdateSeasonForm({
  season,
  onDelete,
  onUpdate,
}: Props): JSX.Element {
  const [name, setName] = useState<string>(season.name)

  const handleDelete: VoidFunction = (): void => {
    onDelete(season)
  }

  const handleNameInput = (e: InputEvent<HTMLInputElement>): void => {
    setName(e.currentTarget.value)
  }
  const handleSubmit: VoidFunction = (): void => {
    onUpdate(season.setName(name))
    setName(season.name)
  }

  return (
    <>
      <span>
        <button type="button" onClick={handleDelete}>
          ❌
        </button>
      </span>
      <form className="update-season-form" onSubmit={handleSubmit}>
        <input value={name} onInput={handleNameInput} />
      </form>
    </>
  )
}
