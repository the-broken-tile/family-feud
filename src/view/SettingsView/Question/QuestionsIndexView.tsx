import { JSX } from "react"
import { Link, Route, Routes } from "react-router"
import { QuestionsListView, ImportQuestion } from "."
import "./questions.css"
import { QuestionView } from "@/view/SettingsView/Question/QuestionView"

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
        <Route path="/:id" Component={QuestionView} />
      </Routes>
    </>
  )
}
