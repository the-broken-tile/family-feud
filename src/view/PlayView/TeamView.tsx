import { JSX } from "react"
import { Team } from "@/model"

type Props = {
  team: Team
}

export function TeamView({ team }: Props): JSX.Element {
  return (
    <div className="team-info">
      {team.name}
      <div className="team-points">{team.points} points</div>
    </div>
  )
}
