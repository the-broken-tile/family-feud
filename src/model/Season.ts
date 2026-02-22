import { Entity, IdInterface } from "."

import { Writeable } from "@/types"

export type SerializedSeason = IdInterface & {
  name: string
}

/**
 * Season is a group of games that shouldn't have the same questions repeated between them.
 */
export class Season extends Entity {
  constructor(public readonly name: string) {
    super()
  }

  public static fromJSON(s: SerializedSeason): Season {
    const season: Writeable<Season> = new Season(s.name)
    season._id = s._id

    return season
  }

  public setName(name: string): Season {
    const season: Writeable<Season> = new Season(name)
    season._id = this._id

    return season
  }
}
