import { Entity, IdInterface } from "@/model"

export const PREFIX: string = "family_feud:"
const MANY_TO_MANY: string = "many_to_many"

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
    const result: T | undefined = all.find(x => x._id === id)

    if (result === undefined) {
      throw new Error(`Could not find ${type} with id ${id}`)
    }

    return result
  }

  public persist<T extends Entity>(model: T | T[]): void {
    if (Array.isArray(model)) {
      for (const m of model) {
        this.persist(m)
      }

      return
    }

    const all: T[] = this.findAll<T>(model._name).filter(
      (m: T): boolean => m._id !== model._id,
    )
    all.push(model)

    this.storage.setItem(`${PREFIX}${model._name}`, JSON.stringify(all))
  }

  public delete<T extends Entity>(model: T | T[]): void {
    if (Array.isArray(model)) {
      for (const m of model) {
        this.persist(m)
      }

      return
    }

    let all: T[] = this.findAll<T>(model._name)
    all = all.filter((m: T): boolean => m._id !== model._id)

    this.storage.setItem(`${PREFIX}${model._name}`, JSON.stringify(all))
  }

  public addMany(model: Entity, children: Entity[]): void {
    this.addManyToMany(
      model._id,
      children.map(x => x._id),
    )
  }

  /**
   * Parent to child
   */
  private addManyToMany(
    parents: string | string[],
    children: string | string[],
  ): void {
    const p: string[] = Array.isArray(parents) ? parents : [parents]
    const c: string[] = Array.isArray(children) ? children : [children]
    const existing: Record<string, string[]> = this.getManyToMany()

    for (const child of c) {
      for (const parent of p) {
        existing[parent] ??= []
        existing[parent].push(child)
      }
    }

    this.storage.setItem(`${PREFIX}${MANY_TO_MANY}`, JSON.stringify(existing))
  }

  public removeManyToMany(model: Entity, children?: Entity[]): void {
    const existing: Record<string, string[]> = this.getManyToMany()
    if (children !== undefined) {
      if (existing[model._id]) {
        const ids: string[] = children.map((e: Entity): string => e._id)

        existing[model._id] = existing[model._id].filter(
          (c: string): boolean => !ids.includes(c),
        )
      }
    } else {
      delete existing[model._id]
    }

    this.storage.setItem(`${PREFIX}${MANY_TO_MANY}`, JSON.stringify(existing))
  }

  /**
   * Parent to child
   */
  public getManyToMany(parents?: string | string[]): Record<string, string[]> {
    const all: Record<string, string[]> =
      JSON.parse(this.storage.getItem(`${PREFIX}${MANY_TO_MANY}`) ?? "null") ??
      {}

    if (parents === undefined) {
      return all
    }

    const p: string[] = Array.isArray(parents) ? parents : [parents]
    const result: Record<string, string[]> = {}
    for (const parent of p) {
      if (all[parent] !== undefined) {
        result[parent] = all[parent]
      }
    }

    return result
  }
}
