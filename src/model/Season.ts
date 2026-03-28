import { Entity, IdInterface } from "."

import { Writeable } from "@/types"

export type SerializedSeason = IdInterface & {
  name: string
  totalGames?: number
  started?: string
  categories?: string[]
}

/**
 * Season is a group of games that shouldn't have the same questions repeated between them.
 * If totalGames is set, all of them will be created when the season is started.
 */
export class Season extends Entity {
  public readonly totalGames?: number = undefined
  public readonly started?: Date = undefined
  constructor(
    public readonly name: string,
    public readonly categories: string[],
  ) {
    super()
  }

  public static fromJSON(s: SerializedSeason): Season {
    const season: Writeable<Season> = new Season(s.name, s.categories ?? [])
    season._id = s._id
    season.totalGames = s.totalGames
    season.started = s.started ? new Date(s.started) : undefined

    return season as Season
  }

  public update(payload: Partial<SerializedSeason>): Season {
    const season: Writeable<Season> = new Season(
      payload.name ?? this.name,
      payload.categories ?? this.categories ?? [],
    )
    season._id = this._id

    season.totalGames =
      payload.hasOwnProperty("totalGames") ?
        payload.totalGames
      : this.totalGames
    if (payload.hasOwnProperty("started")) {
      season.started =
        payload.started === undefined ? undefined : new Date(payload.started)
    } else {
      season.started = this.started
    }

    return season as Season
  }

  public start(): Season {
    return this.update({
      started: new Date().toISOString(),
    })
  }

  public addCategory(category: string): Season {
    return this.update({
      categories: [...this.categories, category],
    })
  }

  public removeCategory(category: string): Season {
    return this.update({
      categories: this.categories.filter(c => c !== category),
    })
  }
}
