import { JSX, useEffect, useState } from "react"
import { useParams } from "react-router"
import { Game } from "../../model/Game"
import { gameRepository } from "../../container"

export function GameView(): JSX.Element {
  const [game, setGame] = useState<Game | null>(null)
  const { id } = useParams<{ id: string }>()

  useEffect((): void => {
    if (id === undefined) {
      return
    }

    setGame(gameRepository.get(id))
  }, [id])

  if (game === null) {
    return <></>
  }
  return <>{id}</>
}
