import config from "@/config.json"

const PREFIX: string = `${config.cachePrefix}settings:`

export type SettingsType = "theme" | "debug"

export class Settings {
  constructor(private readonly storage: Storage) {}

  public get<T>(key: SettingsType): T | undefined {
    return (
      JSON.parse(this.storage.getItem(`${PREFIX}${key}`) ?? "null") ?? undefined
    )
  }

  public set<T>(key: SettingsType, value: T): void {
    this.storage.setItem(`${PREFIX}${key}`, JSON.stringify(value))
  }
}
