import { StrictMode } from "react"
import { JSX } from "react"
import { HashRouter, Route, Routes } from "react-router"
import { SettingsIndex } from "./view/SettingsView"

function App(): JSX.Element {
  return (
    <StrictMode>
      <HashRouter>
        <Routes>
          <Route path="/settings/*" Component={SettingsIndex} />
        </Routes>
      </HashRouter>
    </StrictMode>
  )
}

export default App
