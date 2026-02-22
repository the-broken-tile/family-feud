export type SerializedTeam = Record<string, any> & {
  name: string
  points: number
}

export class Team {
  constructor(
    public readonly name: string,
    public readonly points: number = 0,
  ) {}

  public setName(name: string): Team {
    return new Team(name, this.points)
  }

  public static fromJSON(t: SerializedTeam): Team {
    return new Team(t.name, t.points)
  }
}
