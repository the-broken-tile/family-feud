import { JSX } from "react"
import { Team, Teams } from "@/model"
import { useBodyClassName } from "@/hooks"

type Props = {
  teams: Teams
}

export function WinScreen({ teams }: Props): JSX.Element {
  useBodyClassName("game-over")
  const t: Teams = teams.sort((a, b): number => b.points - a.points)

  return (
    <>
      {t.map(
        (team: Team, index: number): JSX.Element => (
          <div className={index === 0 ? "team winner" : "team"} key={index}>
            {team.name}: {team.points}
          </div>
        ),
      )}
    </>
  )
}
