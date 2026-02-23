import { StrictMode } from "react"
import { JSX } from "react"
import { HashRouter, Link, Route, Routes } from "react-router"
import { SettingsIndex, GameIndexView } from "@/view"
import { BodyClassNameProvider } from "@/hooks/BodyClassNameContext"

function App(): JSX.Element {
  return (
    <StrictMode>
      <BodyClassNameProvider>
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
      </BodyClassNameProvider>
    </StrictMode>
  )
}

export default App
