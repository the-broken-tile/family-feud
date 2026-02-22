import { JSX, useEffect, useState } from "react"
import { Game, Team } from "@/model"
import { useNavigate } from "react-router"
import {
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
      : [new Team("", 0, game), new Team("", 0, game)],
    )
  }, [game])

  const handleStart: VoidFunction = (): void => {
    // setGame(game)
  }

  const handleSave: VoidFunction = (): void => {
    const e: ValidationError[] = validator.validate(teams)
    setErrors(e)

    if (e.length > 0) {
      return
    }

    storage.persist(teams)
  }

  // const handleRoundsInput = (e: ChangeEvent<HTMLInputElement>): void => {
  //   setRounds(
  //     Math.max(Math.min(Number.parseInt(e.currentTarget.value, 10), 10), 1),
  //   )
  // }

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
      {/*<div>*/}
      {/*  Rounds:{" "}*/}
      {/*  <input*/}
      {/*    value={rounds}*/}
      {/*    type="number"*/}
      {/*    step={1}*/}
      {/*    min={1}*/}
      {/*    max={10}*/}
      {/*    onChange={handleRoundsInput}*/}
      {/*  />*/}
      {/*</div>*/}
      <button type="submit">Save</button>{" "}
      <button type="button" onClick={handleStart}>
        Start
      </button>
      <Errors errors={errors} />
    </form>
  )
}
