import { RoundDefinitionRepository, Store } from "."
import { Season, SerializedSeason } from "@/model"

export class SeasonRepository {
  constructor(
    private readonly store: Store,
    private roundDefinitionRepository: RoundDefinitionRepository,
  ) {}

  public findAll(): Season[] {
    return this.store
      .findAll<SerializedSeason>(Season.name)
      .map(Season.fromJSON)
  }

  public get(id: string): Season {
    return Season.fromJSON(this.store.get<SerializedSeason>(id, Season.name))
  }

  public delete(season: Season): void {
    this.store.delete(season)
    this.store.delete(this.roundDefinitionRepository.findAllBySeason(season)) // @todo assert these are deleted
    this.store.removeManyToMany(season)
  }
}
