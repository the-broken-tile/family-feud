import { RoundDefinitionRepository, Store } from "."
import { RoundDefinition, Season, SerializedSeason } from "@/model"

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
    this.store.delete<Season>(season)
    this.store.delete<RoundDefinition>(
      ...this.roundDefinitionRepository.findAllBySeason(season),
    )
    this.store.removeManyToMany(season)
  }

  public persist(season: Season): void {
    this.store.persist(season)
  }
}
