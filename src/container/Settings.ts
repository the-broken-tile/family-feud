import { PREFIX } from "@/container/repository/Store"

const SETTINGS_PREFIX = `${PREFIX}settings:`

export type SettingsType = "theme"

export class Settings {
  constructor(private readonly storage: Storage) {}

  public get<T>(key: SettingsType): T | undefined {
    return (
      JSON.parse(this.storage.getItem(`${SETTINGS_PREFIX}${key}`) ?? "null") ??
      undefined
    )
  }

  public set<T>(key: SettingsType, value: T): void {
    this.storage.setItem(`${SETTINGS_PREFIX}${key}`, JSON.stringify(value))
  }
}
