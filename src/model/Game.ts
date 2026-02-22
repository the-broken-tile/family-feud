import { v4 } from "uuid"
import { Writeable } from "@/types"
import { SerializedTeam, Team } from "."

export type SerializedGame = Record<string, any> & {
  id: string
  teams: SerializedTeam[]
  rounds: number
  created: string
  started?: string
  ended?: string
}

export class Game {
  public readonly id: string
  public readonly created: Date
  public readonly started?: Date
  public readonly ended?: Date

  constructor(
    public readonly teams: Team[],
    public readonly rounds: number,
  ) {
    this.id = v4()
    this.created = new Date()
  }

  public static fromJSON(g: SerializedGame): Game {
    const game: Writeable<Game> = new Game(g.teams.map(Team.fromJSON), g.rounds)
    game.id = g.id
    game.created = new Date(g.created)
    game.started = g.started === undefined ? undefined : new Date(g.started)
    game.ended = g.ended === undefined ? undefined : new Date(g.ended)

    return game
  }
}
