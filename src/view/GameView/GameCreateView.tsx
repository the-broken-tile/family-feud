import { ChangeEvent, JSX, useState } from "react"
import { Game, Team, Season } from "@/model"
import { Errors } from "@/component/Errors"
import { useNavigate } from "react-router"
import { VoidFunction } from "@/types"
import {
  seasonRepository,
  storage,
  validator,
  ValidationError,
} from "@/container"
import { TeamEditView } from "./TeamEditView"

export function GameCreateView(): JSX.Element {
  const seasons: Season[] = seasonRepository.findAll()
  const [teams, setTeams] = useState<Team[]>([new Team(""), new Team("")])
  const [season, setSeason] = useState<Season>(seasons[0])
  const [rounds, setRounds] = useState<number>(3)
  const [errors, setErrors] = useState<ValidationError[]>([])
  const navigate = useNavigate()

  const handleTeamNameChange = (index: number, name: string): void => {
    setTeams([
      ...teams.slice(0, index),
      teams[index].setName(name),
      ...teams.slice(index + 1),
    ])
  }

  const handleSeasonSelect = (e: ChangeEvent<HTMLSelectElement>): void => {
    setSeason(
      seasons.find((s: Season): boolean => s.id === e.currentTarget.value)!,
    )
  }

  const handleSubmit: VoidFunction = (): void => {
    const game: Game = new Game(teams, rounds)
    const validationErrors: ValidationError[] = validator.validate(game)

    setErrors(validationErrors)

    if (validationErrors.length > 0) {
      return
    }

    const newSeasons: Season = season.addGame(game)

    storage.persist(newSeasons)

    navigate(`/game/${game.id}`)
  }

  const handleRoundsInput = (e: ChangeEvent<HTMLInputElement>): void => {
    setRounds(
      Math.max(Math.min(Number.parseInt(e.currentTarget.value, 10), 10), 1),
    )
  }

  if (seasons.length === 0) {
    return <h3>No seasons exist. Create one first.</h3>
  }

  return (
    <form onSubmit={handleSubmit}>
      <select value={season.id} onChange={handleSeasonSelect}>
        {seasons.map(
          (season: Season, key: number): JSX.Element => (
            <option key={key} value={season.id}>
              {season.name}
            </option>
          ),
        )}
      </select>
      Teams:
      {teams.map(
        (team: Team, index: number): JSX.Element => (
          <TeamEditView
            key={index}
            team={team}
            index={index}
            onChange={(name: string): void => handleTeamNameChange(index, name)}
          />
        ),
      )}
      <div>
        Rounds:{" "}
        <input
          value={rounds}
          type="number"
          step={1}
          min={1}
          max={10}
          onChange={handleRoundsInput}
        />
      </div>
      <button type="submit">Start game</button>
      <Errors errors={errors} />
    </form>
  )
}
