import { Answer } from "."

export class RoundAnswer {
  constructor(
    public readonly answer: Answer,
    public readonly revealed: boolean = false,
  ) {}
}
