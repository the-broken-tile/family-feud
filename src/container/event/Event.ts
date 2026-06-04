export default abstract class Event<T> {
  public cancelled: boolean = false
  public readonly name!: string

  constructor(
    public payload: T,
    public readonly stamps: string[] = [],
  ) {}

  public static get eventName(): string {
    throw new Error("Method not implemented")
  }
}
