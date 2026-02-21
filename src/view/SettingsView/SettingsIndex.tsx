import { JSX } from "react"
import { Link, Route, Routes } from "react-router"
import { AllQuestions } from "./AllQuestions"
import { ImportQuestion } from "./ImportQuestion"
import "./settings.css"

export function SettingsIndex(): JSX.Element {
  return (
    <>
      <nav>
        <Link to="/settings/questions">All questions</Link>
        <Link to="/settings/questions/import">Import a question</Link>
      </nav>
      <Routes>
        <Route path="questions" Component={AllQuestions} />
        <Route path="questions/import" Component={ImportQuestion} />
      </Routes>
    </>
  )
}
