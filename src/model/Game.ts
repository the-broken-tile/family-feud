import { Writeable } from "@/types"
import { Entity, IdInterface, Season } from "."

export type SerializedGame = IdInterface & {
  _id: string
  created: string
  started?: string
  ended?: string
  _seasonId: string
}

export class Game extends Entity {
  public readonly created: Date
  public readonly started?: Date
  public readonly ended?: Date

  constructor(public readonly season: Season) {
    super()
    this.created = new Date()
  }

  public get _seasonId(): string {
    return this.season._id
  }

  public static fromJSON(g: SerializedGame, season: Season): Game {
    const game: Writeable<Game> = new Game(season)
    game._id = g._id
    game.created = new Date(g.created)
    game.started = g.started === undefined ? undefined : new Date(g.started)
    game.ended = g.ended === undefined ? undefined : new Date(g.ended)

    return game
  }

  public toJSON(): SerializedGame {
    return {
      _id: this._id,
      created: this.created.toDateString(),
      started: this.started?.toDateString(),
      ended: this.ended?.toDateString(),
      _seasonId: this._seasonId,
    }
  }
}
