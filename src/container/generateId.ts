import { v4 } from "uuid"
import config from "../config.json"

export function generateId(): string {
  return v4().slice(0, config.idLength)
}
