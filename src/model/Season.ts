import { Entity, Game, SerializedGame, IdInterface, Round } from "."
import {
  RoundDefinition,
  SerializedRoundDefinition,
} from "@/model/RoundDefinition"
import { Writeable } from "@/types"

export type SerializedSeason = IdInterface & {
  name: string
  games: SerializedGame[]
  roundDefinitions: SerializedRoundDefinition[]
}

/**
 * Season is a group of games that shouldn't have the same questions repeated between them.
 */
export class Season extends Entity {
  public readonly games: Game[] = []
  constructor(
    public readonly name: string,
    public readonly roundDefinitions: RoundDefinition[],
  ) {
    super()
  }

  public addGame(game: Game): Season {
    const s: Writeable<Season> = new Season(this.name, this.roundDefinitions)

    s.games = [...this.games, game]
    s.id = this.id

    return s
  }

  public static fromJSON(s: SerializedSeason): Season {
    const season: Writeable<Season> = new Season(
      s.name,
      s.roundDefinitions.map(RoundDefinition.fromJSON),
    )
    season.games = s.games.map(
      (g: SerializedGame): Game => Game.fromJSON(g, season),
    )
    season.id = s.id

    return season
  }

  public setName(name: string): Season {
    const season: Writeable<Season> = new Season(name, this.roundDefinitions)
    season.games = this.games
    season.id = this.id

    return season
  }
}
