import { InputEvent, JSX, useState } from "react"
import { Season } from "../../model/Season"
import { VoidFunction } from "../../types"
import { SeasonInfo } from "./SeasonInfo"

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
  const [editing, setEditing] = useState<boolean>(false)
  const [name, setName] = useState<string>(season.name)

  const toggleEditing: VoidFunction = (): void => {
    if (editing) {
      setEditing(false)
      setName(season.name)

      return
    }

    setEditing(true)
  }

  const handleDelete: VoidFunction = (): void => {
    onDelete(season)
  }

  const handleNameInput = (e: InputEvent<HTMLInputElement>): void => {
    setName(e.currentTarget.value)
  }
  const handleSubmit: VoidFunction = (): void => {
    onUpdate(season.setName(name))
    setEditing(false)
    setName(season.name)
  }

  return (
    <>
      <span>
        <button type="button" onClick={toggleEditing}>
          ✏️
        </button>
        <button type="button" onClick={handleDelete}>
          ❌
        </button>
      </span>
      {editing ?
        <form className="update-season-form" onSubmit={handleSubmit}>
          <input value={name} onInput={handleNameInput} />
        </form>
      : <SeasonInfo season={season} />}
    </>
  )
}
