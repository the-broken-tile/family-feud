import { JSX, ReactNode } from "react"
import { Team } from "@/model"

type Props = {
  team: Team
  onClick: () => void
  children?: ReactNode
}

export function TeamView({ team, onClick, children }: Props): JSX.Element {
  return (
    <div
      className={`team-info ${team.active ? "active" : ""}`}
      onClick={onClick}
    >
      <span className="team-name">{team.name}</span>
      <div className="team-points">{team.points} points</div>
      {children}
    </div>
  )
}
