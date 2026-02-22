import { InputEvent, JSX } from "react"
import { Team } from "@/model"

type Props = {
  team: Team
  index: number
  onChange: (name: string) => void
}

export function TeamEditView({ team, onChange, index }: Props): JSX.Element {
  const handleChange = (e: InputEvent<HTMLInputElement>): void => {
    onChange(e.currentTarget.value)
  }

  return (
    <div>
      Team {index + 1}:{" "}
      <input value={team.name} onInput={handleChange} required={true} />
    </div>
  )
}
