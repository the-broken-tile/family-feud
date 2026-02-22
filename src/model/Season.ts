import { Entity, Game, SerializedGame, IdInterface } from "."

export type SerializedSeason = IdInterface &
  Record<string, any> & {
    name: string
    games: SerializedGame[]
  }

/**
 * Season is a group of games that shouldn't have the same questions repeated between them.
 */
export class Season extends Entity {
  constructor(
    public readonly name: string,
    public readonly games: Game[],
    id?: string,
  ) {
    super(id)
  }

  public addGame(game: Game): Season {
    return new Season(this.name, [...this.games, game], this.id)
  }

  public static fromJSON(s: SerializedSeason): Season {
    return new Season(s.name, s.games.map(Game.fromJSON), s.id)
  }

  public setName(name: string): Season {
    return new Season(name, this.games, this.id)
  }
}
