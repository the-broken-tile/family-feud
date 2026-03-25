import { Store } from "."
import { Game, SerializedTeam, Team, Teams } from "@/model"

export class TeamRepository {
  constructor(private readonly store: Store) {}

  public findByGame(game: Game): Teams {
    return this.store
      .findAll<SerializedTeam>(Team.name)
      .filter((t: SerializedTeam): boolean => t._gameId === game._id)
      .map((t: SerializedTeam): Team => Team.fromJSON(t, game)) as Teams
  }
}
