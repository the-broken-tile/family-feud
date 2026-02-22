import { IdInterface } from "."
import { generateId } from "@/container"

export abstract class Entity implements IdInterface {
  public readonly _id: string
  public readonly _name: string

  protected constructor() {
    this._id = generateId()
    this._name = this.constructor.name
  }
}
