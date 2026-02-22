import { Entity } from "../model/Entity"
import { IdInterface } from "../model/IdInterface"

const PREFIX: string = "family_feud:"

export class Store {
  constructor(private readonly storage: Storage) {}

  public findAll<T extends IdInterface>(type: string): T[] {
    return (
      JSON.parse(this.storage.getItem(`${PREFIX}${type}`) ?? "null") ??
      ([] as T[])
    )
  }

  public get<T extends IdInterface>(id: string, type: string): T {
    const all: T[] = this.findAll(type)
    const result: T | undefined = all.find(x => x.id === id)

    if (result === undefined) {
      throw new Error(`Could not find ${type} with id ${id}`)
    }

    return result
  }

  public persist<T extends Entity>(model: T): void {
    let all: T[] = this.findAll<T>(model._name)
    all = all.filter((m: T): boolean => m.id !== model.id)
    all.push(model)

    this.storage.setItem(`${PREFIX}${model._name}`, JSON.stringify(all))
  }

  public delete<T extends Entity>(model: T): void {
    let all: T[] = this.findAll<T>(model._name)
    all = all.filter((m: T): boolean => m.id !== model.id)

    this.storage.setItem(`${PREFIX}${model._name}`, JSON.stringify(all))
  }
}
