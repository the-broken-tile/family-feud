export class AnswerMatcher {
  constructor(private readonly ignoredWords: string[]) {}
  public match(input: string, answer: string, alt: string[] = []): boolean {
    return (
      this.normalize(input) === this.normalize(answer) ||
      (alt.length > 0 && alt.some((a: string): boolean => this.match(input, a)))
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
