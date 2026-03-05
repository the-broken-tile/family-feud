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
    return this.update({
      active,
    })
  }

  public get _gameId(): string {
    return this.game._id
  }

  public setName(name: string): Team {
    return this.update({ name })
  }

  public addPoints(points: number): Team {
    return this.update({ points: points + this.points })
  }

  public static fromJSON(t: SerializedTeam, game: Game): Team {
    const team: Writeable<Team> = new Team(t.name, t.points, game, t.active)
    team._id = t._id

    return team as Team
  }

  private update(payload: Partial<SerializedTeam>): Team {
    const t: Writeable<Team> = new Team(
      payload.name ?? this.name,
      payload.points ?? this.points,
      this.game,
      payload.active ?? this.active,
    )
    t._id = this._id

    return t as Team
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
