import { Season } from "@/model"
import { SeasonRepository } from "@/container/repository"

export class SeasonFactory {
  constructor(private readonly seasonRepository: SeasonRepository) {}
  public build(name: string): Season {
    const season: Season = new Season(name, [])
    this.seasonRepository.persist(season)

    return season
  }
}
