import { Store } from "./Store"
import { Season, SerializedSeason } from "../model/Season"

export class SeasonRepository {
  constructor(private readonly store: Store) {}

  public findAll(): Season[] {
    return this.store
      .findAll<SerializedSeason>(Season.name)
      .map(Season.fromJSON)
  }

  public get(id: string): Season {
    return Season.fromJSON(this.store.get<SerializedSeason>(id, Season.name))
  }
}
