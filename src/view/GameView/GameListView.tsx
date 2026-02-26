import { JSX, useEffect, useState } from "react"
import { Link } from "react-router"
import { gameRepository } from "@/container"
import { Game } from "@/model"

export function GameListView(): JSX.Element {
  const [showEnded, setShowEnded] = useState<boolean | undefined>(undefined)
  const [games, setGames] = useState(gameRepository.findBy({ ended: false }))

  useEffect((): void => {
    setGames(gameRepository.findBy({ ended: showEnded }))
  }, [showEnded])

  const gameLinkLabel = (game: Game): string => {
    if (game.started === undefined) {
      return "Configure"
    }

    if (game.ended === undefined) {
      return "Continue"
    }

    return "Show"
  }

  const handleDeleteGame = (game: Game): void => {
    gameRepository.delete(game)
    setGames(games.filter(g => g._id !== game._id))
  }

  return (
    <>
      <span>
        <label>Show ended</label>
        <input
          id="show-ended-yes"
          type="radio"
          checked={showEnded === true}
          onClick={(): void => setShowEnded(true)}
          readOnly={true}
        />{" "}
        <label htmlFor="show-ended-yes">Yes</label>
        <input
          id="show-ended-no"
          type="radio"
          checked={showEnded === false}
          onClick={(): void => setShowEnded(false)}
          readOnly={true}
        />{" "}
        <label htmlFor="show-ended-no">No</label>
        <input
          id="show-ended-both"
          type="radio"
          checked={showEnded === undefined}
          onClick={(): void => setShowEnded(undefined)}
          readOnly={true}
        />
        <label htmlFor="show-ended-both">Both</label>
      </span>
      <table>
        <thead>
          <tr>
            <th>Season</th>
            <th>ID</th>
            <th>&nbsp;</th>
          </tr>
        </thead>
        <tbody>
          {games.map(
            (game: Game): JSX.Element => (
              <tr key={game._id}>
                <td>{game.season.name}</td>
                <td>
                  <Link to={`/game/${game._id}`}>{gameLinkLabel(game)}</Link>
                </td>
                <td>
                  <button type="button" onClick={() => handleDeleteGame(game)}>
                    ❌
                  </button>
                </td>
              </tr>
            ),
          )}
        </tbody>
      </table>
    </>
  )
}
