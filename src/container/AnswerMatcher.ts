export class AnswerMatcher {
  constructor(private readonly ignoredWords: string[]) {}
  public match(input: string, answers: string[]): boolean {
    return answers.some(
      (a: string): boolean => this.normalize(a) === this.normalize(input),
    )
  }

  private normalize(str: string): string {
    return str
      .toLowerCase()
      .normalize("NFD")
      .replace(/\p{Diacritic}/gu, "") // remove accents.
      .split(" ")
      .filter((word: string): boolean => !this.ignoredWords.includes(word))
      .join("") // intentionally one word, to ignore spaces.
  }
}
