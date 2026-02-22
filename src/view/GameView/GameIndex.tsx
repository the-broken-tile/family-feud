import { JSX } from "react"
import { Link, Route, Routes } from "react-router"
import { GameCreateView } from "./GameCreateView"
import { GameView } from "./GameView"

export function GameIndex(): JSX.Element {
  return (
    <>
      <nav>
        <Link to="/game/create">Start a new game</Link>
      </nav>
      <Routes>
        <Route path="/create" Component={GameCreateView} />
        <Route path="/:id" Component={GameView} />
      </Routes>
    </>
  )
}
