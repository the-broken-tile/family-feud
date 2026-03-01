import { InputEvent, JSX, useEffect, useState } from "react"
import { Link, useNavigate, useParams } from "react-router"
import { RoundDefinition, Season } from "@/model"
import {
  roundDefinitionRepository,
  seasonRepository,
  storage,
  seasonManager,
} from "@/container"
import { RoundDefinitionEditTable } from "@/view/SettingsView/Season/RoundDefinitionEditTable"
import { Errors } from "@/component/Errors"

export function EditSeasonView(): JSX.Element {
  const { id } = useParams<{ id: string }>()
  const [season, setSeason] = useState<Season>(seasonRepository.get(id!))
  const [name, setName] = useState<string>(season.name)
  const [totalGames, setTotalGames] = useState<number | undefined>(
    season.totalGames,
  )
  const [errors, setErrors] = useState<string[]>([])
  const [roundDefinitions, setRoundDefinitions] = useState<RoundDefinition[]>(
    [],
  )
  const [definitionsToDelete, setDefinitionsToDelete] = useState<
    RoundDefinition[]
  >([])
  const navigate = useNavigate()

  useEffect((): void => {
    setRoundDefinitions(roundDefinitionRepository.findAllBySeason(season))
  }, [season])

  const handleDelete: VoidFunction = (): void => {
    seasonRepository.delete(season)
    navigate("/settings/seasons")
  }

  const handleNameInput = (e: InputEvent<HTMLInputElement>): void => {
    setName(e.currentTarget.value)
  }

  const handleSubmit: VoidFunction = (): void => {
    const s: Season = season.update({ name, totalGames })
    storage.persist(s)
    storage.persist(roundDefinitions)
    // @todo removing doesn't work properly, stays in cache, but is unreachable.
    storage.removeManyToMany(season, definitionsToDelete)
    storage.addMany(s, roundDefinitions)
    setSeason(s)
  }

  const handleAddNewRoundDefinition: VoidFunction = (): void => {
    setRoundDefinitions(prev => [...prev, RoundDefinition.initial()])
  }

  const handleRoundDefinitionDelete = (r: RoundDefinition): void => {
    setRoundDefinitions(prev => prev.filter(p => p._id !== r._id))
    setDefinitionsToDelete(prev => [...prev, r])
  }

  const handleUpdateRoundDefinition = (r: RoundDefinition): void => {
    setRoundDefinitions(prev => {
      const i: number = prev.findIndex(p => p._id === r._id)

      return [...prev.slice(0, i), r, ...prev.slice(i + 1)]
    })
  }

  const handleTotalGamesChange = (e: InputEvent<HTMLInputElement>): void => {
    const value: string = e.currentTarget.value

    setTotalGames(value === "" ? undefined : Number.parseInt(value))
  }

  const handleStartSeason: VoidFunction = (): void => {
    try {
      setSeason(seasonManager.start(season))
    } catch (err) {
      setErrors([(err as Error).message])
    }
  }

  return (
    <form className="season-edit-form" onSubmit={handleSubmit}>
      <h3>
        Season ({season._id}) {season.name}
      </h3>
      <section>
        <span>
          <button type="button" onClick={handleDelete}>
            ❌
          </button>
        </span>
        <input value={name} onInput={handleNameInput} />
      </section>
      <section>
        <RoundDefinitionEditTable
          roundDefinitions={roundDefinitions}
          onChange={handleUpdateRoundDefinition}
          onDelete={handleRoundDefinitionDelete}
        />
      </section>
      <section>
        <button type="button" onClick={handleAddNewRoundDefinition}>
          Add round
        </button>
      </section>
      <section>
        <label htmlFor="total-games">Total games:</label>
        <input
          min={1}
          step={1}
          id="total-games"
          type="number"
          value={totalGames ?? ""}
          onInput={handleTotalGamesChange}
        />
        <span>(leave blank for no limit)</span>
      </section>
      <section>
        <button type="submit">Save</button>
        {season.totalGames !== undefined && (
          <>
            <button
              type="button"
              disabled={season.started !== undefined}
              onClick={handleStartSeason}
            >
              Start
            </button>
            <Link to={`/settings/seasons/${season._id}/questions`}>
              Export questions
            </Link>
          </>
        )}
      </section>
      <Errors errors={errors} />
    </form>
  )
}
