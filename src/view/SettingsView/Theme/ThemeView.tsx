import { JSX, useState, ChangeEvent } from "react"
import { Theme, themes } from "."
import { settings } from "@/container"

export function ThemeView(): JSX.Element {
  const [theme, setTheme] = useState<Theme>(
    settings.get<Theme>("theme") ?? "default",
  )

  const handleInput = (e: ChangeEvent<HTMLInputElement>): void => {
    const t: Theme = e.target.value
    setTheme(t)
    settings.set("theme", t)
  }

  return (
    <ul>
      {themes.map(
        (t: Theme): JSX.Element => (
          <li key={t}>
            <label htmlFor={`theme-${t}`}>{t}</label>{" "}
            <input
              id={`theme-${t}`}
              type="radio"
              value={t}
              checked={t === theme}
              onChange={handleInput}
            />
          </li>
        ),
      )}
    </ul>
  )
}
