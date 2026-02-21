import { v4 } from "uuid"

export abstract class Entity {
  private readonly _id: string
  private readonly _name: string
  protected constructor() {
    this._id = v4()
    this._name = this.constructor.name
  }

  public get name(): string {
    return this._name
  }

  get id(): string {
    return this._id
  }
}
