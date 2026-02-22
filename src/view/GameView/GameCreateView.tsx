import { ChangeEvent, JSX, useState } from "react"
import { Team } from "../../model/Team"
import { TeamEditView } from "./TeamEditView"
import { Game } from "../../model/Game"
import { seasonRepository, storage } from "../../container"
import { useNavigate } from "react-router"
import { Season } from "../../model/Season"

export function GameCreateView(): JSX.Element {
  const seasons: Season[] = seasonRepository.findAll()
  const [teams, setTeams] = useState<Team[]>([new Team(""), new Team("")])
  const [season, setSeason] = useState<Season>(seasons[0])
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

  const handleSubmit = (): void => {
    const game: Game = new Game(teams)
    const newSeasons: Season = season.addGame(game)

    storage.persist(newSeasons)

    navigate(`/game/${game.id}`)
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
      <button type="submit">Start game</button>
    </form>
  )
}
