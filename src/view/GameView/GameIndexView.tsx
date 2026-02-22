import { JSX } from "react"
import { Link, Route, Routes } from "react-router"
import { GameCreateView } from "./GameCreateView"
import { GameView } from "./GameView"
import { GameListView } from "@/view/GameView/GameListView"

export function GameIndexView(): JSX.Element {
  return (
    <>
      <nav>
        <Link to="/game">All games</Link>
        <Link to="/game/create">Create a new game</Link>
      </nav>
      <Routes>
        <Route path="/" Component={GameListView} />
        <Route path="/create" Component={GameCreateView} />
        <Route path="/:id" Component={GameView} />
      </Routes>
    </>
  )
}
