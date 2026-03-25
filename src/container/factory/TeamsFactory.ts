import { Game, Team, Teams } from "@/model"
import { Store } from "@/container/repository"

export class TeamsFactory {
  constructor(private readonly storage: Store) {}
  public build(game: Game): Teams {
    const teams: Teams = [
      new Team("Team 1", 0, game),
      new Team("Team 2", 0, game),
    ]
    this.storage.persist(...teams)

    return teams
  }
}
