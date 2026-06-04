import {
  EventSubscriber,
  EventHandler,
  Registry,
  EventBusInterface,
  Event,
} from "."
import ModeManager from "@/container/ModeManager"
import { v4 } from "uuid"

export default class EventBus implements EventBusInterface {
  private subscribers: { [eventName: string]: EventSubscriber<any>[] } = {}
  public readonly id: string = v4()

  constructor(
    private readonly modeManager: ModeManager,
    private channel: BroadcastChannel,
  ) {
    this.channel.onmessage = this.onMessage.bind(this) as (
      message: unknown,
    ) => void
  }

  public register<T extends Event<any>>(
    eventName: string,
    handler: EventHandler<T>,
    priority: number = 0,
  ): Registry {
    const subscriber: EventSubscriber<T> = { priority, handler }

    if (!this.subscribers[eventName]) {
      this.subscribers[eventName] = []
    }

    // Find the correct position to insert the subscriber based on its priority
    let insertIndex: number = this.subscribers[eventName].findIndex(
      sub => sub.priority < priority,
    )
    if (insertIndex === -1) {
      insertIndex = this.subscribers[eventName].length
    }

    this.subscribers[eventName].splice(insertIndex, 0, subscriber)

    // Return an unregister function
    return (): void => {
      if (this.subscribers[eventName]) {
        this.subscribers[eventName] = this.subscribers[eventName].filter(
          sub => sub.handler !== handler,
        )
      }
    }
  }

  public dispatch<T extends Event<G>, G>(event: T): G {
    if (event.stamps.includes(this.id)) {
      return event.payload
    }

    event.stamps.push(this.id)
    const eventName: string = event.name

    const eventSubscribers: EventSubscriber<Event<G>>[] =
      this.subscribers[eventName]

    if (!eventSubscribers) {
      return event.payload
    }

    // Get a reference for each subscriber, in case one of them gets unregistered in the run.
    const subscribers: EventSubscriber<Event<any>>[] = [...eventSubscribers]
    for (const subscriber of subscribers) {
      subscriber.handler(event)

      if (event.cancelled) {
        break
      }
    }

    if (this.modeManager.mode !== "standalone") {
      this.channel.postMessage(event)
    }

    return event.payload
  }

  private onMessage(message: MessageEvent<Event<any>>): void {
    debugger
    this.dispatch(message.data)
  }
}
