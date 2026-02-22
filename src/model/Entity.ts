import { v4 } from "uuid"
import { IdInterface } from "."

export abstract class Entity implements IdInterface {
  public readonly _id: string
  public readonly _name: string

  protected constructor() {
    this._id = v4()
    this._name = this.constructor.name
  }
}
