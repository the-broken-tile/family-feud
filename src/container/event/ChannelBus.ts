import EventBusInterface from "@/container/event/EventBusInterface"
import { EventHandler, Registry } from "."
import Event from "./Event"

export default class ChannelBus implements EventBusInterface {
  public register<T extends Event<any>>(
    eventName: string,
    handler: EventHandler<T>,
    priority: number,
  ): Registry {
    throw new Error("Method not implemented.")
  }
  public dispatch<T extends Event<G>, G>(event: T): G {
    throw new Error("Method not implemented.")
  }
}
