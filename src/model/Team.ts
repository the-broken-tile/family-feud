import { Entity, IdInterface, Game } from "."
import { Writeable } from "@/types"

export type SerializedTeam = IdInterface & {
  _id: string
  name: string
  points: number
  _gameId: string
  active: boolean
}

export class Team extends Entity {
  constructor(
    public readonly name: string,
    public readonly points: number,
    public readonly game: Game,
    public readonly active: boolean = false,
  ) {
    super()
  }

  public activate(active: boolean = true): Team {
    const t: Writeable<Team> = new Team(
      this.name,
      this.points,
      this.game,
      active,
    )
    t._id = this._id

    return t
  }

  public get _gameId(): string {
    return this.game._id
  }

  public setName(name: string): Team {
    return new Team(name, this.points, this.game)
  }

  public static fromJSON(t: SerializedTeam, game: Game): Team {
    const team: Writeable<Team> = new Team(t.name, t.points, game, t.active)
    team._id = t._id

    return team
  }

  public toJSON(): SerializedTeam {
    return {
      _id: this._id,
      name: this.name,
      points: this.points,
      _gameId: this._gameId,
      active: this.active,
    }
  }
}
