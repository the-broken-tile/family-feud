import { Entity, IdInterface } from "@/model"
import config from "@/config.json"
const PREFIX: string = config.cachePrefix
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

  public persist<T extends Entity>(...models: T[]): void {
    for (const model of models) {
      this.persistSingle<T>(model)
    }
  }

  private persistSingle<T extends Entity>(model: T): void {
    const all: Entity[] = this.findAll(model._name)
    const i: number = all.findIndex((x: Entity): boolean => x._id === model._id)

    this.storage.setItem(
      `${PREFIX}${model._name}`,
      JSON.stringify(
        i === -1 ?
          [...all, model]
        : [...all.slice(0, i), model, ...all.slice(i + 1)],
      ),
    )
  }

  public delete<T extends Entity>(
    ...models: Array<T & { __forceGeneric?: never }>
  ): void {
    if (models.length === 0) {
      return
    }

    const ids: string[] = models.map((m: T): string => m._id)
    const name: string = models[0]._name

    const all: T[] = this.findAll<T>(name).filter(
      (m: Entity): boolean => !ids.includes(m._id),
    )

    this.storage.setItem(`${PREFIX}${name}`, JSON.stringify(all))
  }

  public addMany(model: Entity, ...children: Entity[]): void {
    this.addManyToMany(
      model._id,
      children.map((x: Entity): string => x._id),
    )
  }

  /**
   * Parent to child
   */
  private addManyToMany(parent: string, children: string[]): void {
    const c: string[] = children
    const existing: Record<string, string[]> = this.getManyToMany()

    for (const child of c) {
      existing[parent] ??= []
      if (existing[parent].includes(child)) {
        continue
      }

      existing[parent].push(child)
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
