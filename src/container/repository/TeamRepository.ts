import { Store } from "."
import { Game, SerializedTeam, Team } from "@/model"

export class TeamRepository {
  constructor(private readonly store: Store) {}

  public findByGame(game: Game): [Team, Team] {
    return this.store
      .findAll<SerializedTeam>(Team.name)
      .filter(t => t._gameId === game._id)
      .map(t => Team.fromJSON(t, game)) as [Team, Team]
  }
}
