import { SerializedTeam, Team } from "./Team"
import { v4 } from "uuid"

export type SerializedGame = Record<string, any> & {
  teams: SerializedTeam[]
}

export class Game {
  public readonly id: string
  constructor(public readonly teams: Team[]) {
    this.id = v4()
  }

  public static fromJSON(g: SerializedGame): Game {
    return new Game(g.teams.map(Team.fromJSON))
  }
}
