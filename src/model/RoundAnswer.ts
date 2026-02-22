export type SerializedRoundAnswer = {
  answer: string
  revealed: boolean
}

export class RoundAnswer {
  constructor(
    public readonly answer: string,
    public readonly revealed: boolean = false,
  ) {}

  public static fromJSON(r: SerializedRoundAnswer): RoundAnswer {
    return new RoundAnswer(r.answer, r.revealed)
  }

  public toJSON(): SerializedRoundAnswer {
    return {
      answer: this.answer,
      revealed: this.revealed,
    }
  }
}
