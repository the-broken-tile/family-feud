import { Entity, SerializedGame, IdInterface } from "."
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
  constructor(
    public readonly name: string,
    public readonly roundDefinitions: RoundDefinition[],
  ) {
    super()
  }

  public static fromJSON(s: SerializedSeason): Season {
    const season: Writeable<Season> = new Season(
      s.name,
      s.roundDefinitions.map(RoundDefinition.fromJSON),
    )
    season._id = s._id

    return season
  }

  public setName(name: string): Season {
    const season: Writeable<Season> = new Season(name, this.roundDefinitions)
    season._id = this._id

    return season
  }
}
