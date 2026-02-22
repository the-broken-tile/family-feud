import { Store } from "."
import { Season, RoundDefinition, SerializedRoundDefinition } from "@/model"

export class RoundDefinitionRepository {
  constructor(private readonly store: Store) {}

  public findAll(): RoundDefinition[] {
    return this.store
      .findAll<SerializedRoundDefinition>(RoundDefinition.name)
      .map(RoundDefinition.fromJSON)
  }
  public findAllBySeason(season: Season): RoundDefinition[] {
    const all: RoundDefinition[] = this.findAll()
    const ids: string[] = this.store.getManyToMany(season._id)[season._id] ?? []

    return all.filter((r: RoundDefinition): boolean => ids.includes(r._id))
  }
}
