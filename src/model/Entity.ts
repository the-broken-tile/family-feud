import { v4 } from "uuid"
import { IdInterface } from "./IdInterface"

export abstract class Entity implements IdInterface {
  public readonly id: string
  public readonly _name: string
  protected constructor(id?: string) {
    this.id = id ?? v4()
    this._name = this.constructor.name
  }
}
