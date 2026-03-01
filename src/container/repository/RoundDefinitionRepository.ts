import { Store } from "."
import {
  Season,
  RoundDefinition,
  SerializedRoundDefinition,
  Game,
} from "@/model"

export class RoundDefinitionRepository {
  constructor(private readonly store: Store) {}

  public findAll(): RoundDefinition[] {
    return this.store
      .findAll<SerializedRoundDefinition>(RoundDefinition.name)
      .map(RoundDefinition.fromJSON)
  }

  public findAllByGame(game: Game): RoundDefinition[] {
    const ids: string[] = this.store.getManyToMany(game._id)[game._id] ?? []

    if (ids.length === 0) {
      return this.findAllBySeason(game.season)
    }

    const all: RoundDefinition[] = this.findAll()

    return all.filter((r: RoundDefinition): boolean => ids.includes(r._id))
  }

  public findAllBySeason(season: Season): RoundDefinition[] {
    const all: RoundDefinition[] = this.findAll()
    const ids: string[] = this.store.getManyToMany(season._id)[season._id] ?? []

    return all.filter((r: RoundDefinition): boolean => ids.includes(r._id))
  }
}
