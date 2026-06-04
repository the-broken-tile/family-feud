import Event from "./Event"
export default class PingEvent extends Event<void> {
  public readonly name: string = PingEvent.eventName

  public static get eventName(): string {
    return PingEvent.name
  }
}
