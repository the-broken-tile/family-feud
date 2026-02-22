import { Entity, IdInterface, Game } from "."

export type SerializedTeam = IdInterface & {
  name: string
  points: number
  _gameId: string
}

export class Team extends Entity {
  constructor(
    public readonly name: string,
    public readonly points: number,
    public readonly game: Game,
  ) {
    super()
  }

  public get _gameId(): string {
    return this.game._id
  }

  public setName(name: string): Team {
    return new Team(name, this.points, this.game)
  }

  public static fromJSON(t: SerializedTeam, game: Game): Team {
    return new Team(t.name, t.points, game)
  }

  public toJSON(): SerializedTeam {
    return {
      _id: this._id,
      name: this.name,
      points: this.points,
      _gameId: this._gameId,
    }
  }
}
