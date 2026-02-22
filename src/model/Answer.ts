export type SerializedAnswer = Record<string, any> & {
  text: string
  count: number
  alt: string[]
}

export class Answer {
  constructor(
    public readonly text: string,
    public readonly count: number,
    public readonly alt: string[] = [],
  ) {}

  public static fromJSON(a: SerializedAnswer): Answer {
    return new Answer(a.text, a.count, a.alt)
  }
}
