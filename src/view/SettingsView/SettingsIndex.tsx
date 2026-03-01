import { JSX } from "react"
import { Link, Route, Routes } from "react-router"
import { QuestionsIndexView } from "./Question"
import { SeasonsIndexView } from "./Season"
import { ThemeView } from "./Theme"
import "./settings.css"

export function SettingsIndex(): JSX.Element {
  return (
    <>
      <nav>
        <Link to="/settings/questions">Questions</Link>
        <Link to="/settings/seasons">Seasons</Link>
        <Link to="/settings/themes">Themes</Link>
      </nav>
      <Routes>
        <Route path="questions/*" Component={QuestionsIndexView} />
        <Route path="seasons/*" Component={SeasonsIndexView} />
        <Route path="themes/*" Component={ThemeView} />
      </Routes>
    </>
  )
}
