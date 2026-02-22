import { StrictMode } from "react"
import { JSX } from "react"
import { HashRouter, Link, Route, Routes } from "react-router"
import { SettingsIndex } from "./view/SettingsView"
import { GameIndex } from "./view/GameView"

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
          <Route path="/game/*" Component={GameIndex} />
        </Routes>
      </HashRouter>
    </StrictMode>
  )
}

export default App
