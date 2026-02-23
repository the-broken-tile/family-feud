import { JSX, useEffect, useState } from "react"
import { useParams } from "react-router"
import { Game } from "@/model"
import { gameRepository } from "@/container"
import { ConfigureGameView } from "@/view/GameView/ConfigureGameView"
import { PlayView } from "@/view/PlayView"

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

  if (game.started === undefined) {
    return <ConfigureGameView game={game} />
  }

  if (game.ended !== undefined) {
    return <>{id} is ended</>
  }

  return <PlayView game={game} />
}
