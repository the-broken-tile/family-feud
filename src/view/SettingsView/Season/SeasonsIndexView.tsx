import { JSX } from "react"
import { Link, Route, Routes } from "react-router"
import {
  SeasonsListView,
  EditSeasonView,
  CreateSeasonView,
  ExportQuestions,
} from "."

export function SeasonsIndexView(): JSX.Element {
  return (
    <>
      <nav>
        <Link to="/settings/seasons">All Seasons</Link>
      </nav>
      <Routes>
        <Route path="/" Component={SeasonsListView} />
        <Route path="/new" Component={CreateSeasonView} />
        <Route path="/:id" Component={EditSeasonView} />
        <Route path="/:id/questions" Component={ExportQuestions} />
      </Routes>
    </>
  )
}
