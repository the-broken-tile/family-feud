import { StrictMode } from "react"
import { JSX } from "react"
import { HashRouter, Link, Route, Routes } from "react-router"
import { SettingsIndex, GameIndexView } from "@/view"

function App(): JSX.Element {
  return (
    <StrictMode>
      <HashRouter>
        <nav>
          <Link to="/settings">Settings</Link>
          <Link to="/game">Game</Link>
        </nav>
        <Routes>
          <Route path="/settings/*" Component={SettingsIndex} />
          <Route path="/game/*" Component={GameIndexView} />
        </Routes>
      </HashRouter>
    </StrictMode>
  )
}

export default App
