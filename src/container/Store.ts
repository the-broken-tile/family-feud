import { Entity } from "../model/Entity"

const PREFIX: string = "family_feud:"

export class Store {
  constructor(private readonly storage: Storage) {}

  public findAll<T extends Entity>(type: string): T[] {
    return (
      JSON.parse(this.storage.getItem(`${PREFIX}${type}`) ?? "null") ??
      ([] as T[])
    )
  }

  public persist<T extends Entity>(model: T): void {
    let all: T[] = this.findAll<T>(model.name)
    all = all.filter((m: T): boolean => m.id !== model.id)
    all.push(model)

    this.storage.setItem(`${PREFIX}${model.name}`, JSON.stringify(all))
  }
}
