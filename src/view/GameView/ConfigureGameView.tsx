import { JSX, useEffect, useState } from "react"
import { Game, Round, Team } from "@/model"
import { useNavigate } from "react-router"
import {
  gameManager,
  storage,
  teamRepository,
  ValidationError,
  validator,
} from "@/container"
import { Errors } from "@/component/Errors"
import { TeamEditView } from "@/view/GameView/TeamEditView"

type Props = {
  game: Game
}

export function ConfigureGameView({ game }: Props): JSX.Element {
  const [teams, setTeams] = useState<Team[]>([])
  // @todo change with RoundDefinition, read from Season first
  // const [rounds, setRounds] = useState<number>(3)
  const [errors, setErrors] = useState<ValidationError[]>([])
  const navigate = useNavigate()

  useEffect(() => {
    const existingTeams: Team[] = teamRepository.findByGame(game)
    setTeams(
      existingTeams.length > 0 ?
        existingTeams
      : [new Team("Team 1", 0, game), new Team("Team 2", 0, game)],
    )
  }, [game])

  const handleStart: VoidFunction = (): void => {
    const round: Round = gameManager.startRound(game)
    storage.persist(game.start())
    storage.persist(round)
    navigate(`/game/${game._id}`) // reload
  }

  const handleSave: VoidFunction = (): void => {
    const e: ValidationError[] = validator.validate(teams)
    setErrors(e)

    if (e.length > 0) {
      return
    }

    storage.persist(teams)
  }

  const handleTeamNameChange = (index: number, name: string): void => {
    setTeams([
      ...teams.slice(0, index),
      teams[index].setName(name),
      ...teams.slice(index + 1),
    ])
  }

  return (
    <form onSubmit={handleSave}>
      <div>
        Teams:
        {teams.map(
          (team: Team, index: number): JSX.Element => (
            <TeamEditView
              key={index}
              team={team}
              index={index}
              onChange={(name: string): void =>
                handleTeamNameChange(index, name)
              }
            />
          ),
        )}
      </div>
      <button type="submit">Save</button>{" "}
      <button type="button" onClick={handleStart}>
        Start
      </button>
      <Errors errors={errors} />
    </form>
  )
}
