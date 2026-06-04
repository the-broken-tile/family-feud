import EventBusInterface from "./EventBusInterface"
import Event from "./Event"

export interface Registry {
  (): void
}

export type EventHandler<T extends Event<any>> = (event: T) => void

export interface EventSubscriber<T extends Event<any>> {
  priority: number
  handler: EventHandler<T>
}

export type { EventBusInterface }
export { Event }
