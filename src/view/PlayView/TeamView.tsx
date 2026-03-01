import { JSX } from "react"
import { Team } from "@/model"

type Props = {
  team: Team
  onClick: () => void
}

export function TeamView({ team, onClick }: Props): JSX.Element {
  return (
    <div
      className={`team-info ${team.active ? "active" : ""}`}
      onClick={onClick}
    >
      <div className="team-info-row">
        <span className="team-name">{team.name}</span>:{" "}
        <span className="team-points">{team.points} </span>
      </div>
    </div>
  )
}
