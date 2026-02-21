export class Answer {
  constructor(
    public readonly text: string,
    public readonly count: number,
    public readonly alt: string[] = [],
  ) {}
}
