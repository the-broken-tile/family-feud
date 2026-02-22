import { JSX } from "react"
import { Link, Route, Routes } from "react-router"
import { QuestionsListView, ImportQuestion } from "."
import "./questions.css"

export function QuestionsIndexView(): JSX.Element {
  return (
    <>
      <nav>
        <Link to="/settings/questions">All questions</Link>
        <Link to="/settings/questions/import">Import a question</Link>
      </nav>
      <Routes>
        <Route path="import" Component={ImportQuestion} />
        <Route path="/" Component={QuestionsListView} />
      </Routes>
    </>
  )
}
