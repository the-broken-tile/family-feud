import { ChangeEvent, JSX, useState } from "react"
import { Link, Route, Routes } from "react-router"
import { QuestionsIndexView } from "./Question"
import { SeasonsIndexView } from "./Season"
import { Theme, ThemeView } from "./Theme"
import "./settings.css"
import { settings } from "@/container"

export function SettingsIndex(): JSX.Element {
  const [debug, setDebug] = useState(settings.get<boolean>("debug") ?? false)
  const onDebugChange = (e: ChangeEvent<HTMLInputElement>): void => {
    setDebug(e.currentTarget.checked)
    settings.set<boolean>("debug", e.currentTarget.checked)
  }

  return (
    <>
      <nav>
        <Link to="/settings/questions">Questions</Link>
        <Link to="/settings/seasons">Seasons</Link>
        <Link to="/settings/themes">Themes</Link>
      </nav>
      <div>
        <input
          id="debug"
          onChange={onDebugChange}
          type="checkbox"
          checked={debug}
        />
        <label htmlFor="debug">Debug</label>
      </div>
      <Routes>
        <Route path="questions/*" Component={QuestionsIndexView} />
        <Route path="seasons/*" Component={SeasonsIndexView} />
        <Route path="themes/*" Component={ThemeView} />
      </Routes>
    </>
  )
}
