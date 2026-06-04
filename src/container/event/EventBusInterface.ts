import { Event, EventHandler, Registry } from "@/container/event/index"

export default interface EventBusInterface {
  register<T extends Event<any>>(
    eventName: string,
    handler: EventHandler<T>,
    priority: number,
  ): Registry

  dispatch<T extends Event<G>, G>(event: T): G
}
