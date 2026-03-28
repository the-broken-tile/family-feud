import { InputEvent, JSX, useEffect, useState } from "react"
import { Link, NavigateFunction, useNavigate, useParams } from "react-router"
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
  const [errors, setErrors] = useState<string[]>([])
  const [roundDefinitions, setRoundDefinitions] = useState<RoundDefinition[]>(
    [],
  )
  const navigate: NavigateFunction = useNavigate()

  useEffect((): void => {
    setRoundDefinitions(roundDefinitionRepository.findAllBySeason(season))
  }, [season])

  const handleDelete: VoidFunction = (): void => {
    seasonRepository.delete(season)
    navigate("/settings/seasons")
  }

  const handleNameInput = (e: InputEvent<HTMLInputElement>): void => {
    const s: Season = season.update({ name: e.currentTarget.value })
    setSeason(s)
    storage.persist(s)
  }

  const handleAddNewRoundDefinition: VoidFunction = (): void => {
    const newDefinition: RoundDefinition = RoundDefinition.initial()
    const definitions: RoundDefinition[] = [...roundDefinitions, newDefinition]
    storage.persist(newDefinition)
    storage.addMany(season, newDefinition)
    setRoundDefinitions(definitions)
  }

  const handleRoundDefinitionDelete = (r: RoundDefinition): void => {
    storage.delete(r)
    storage.removeManyToMany(season, [r])
    setRoundDefinitions(prev => prev.filter(p => p._id !== r._id))
  }

  const handleUpdateRoundDefinition = (r: RoundDefinition): void => {
    setRoundDefinitions((prev: RoundDefinition[]): RoundDefinition[] => {
      const i: number = prev.findIndex(
        (p: RoundDefinition): boolean => p._id === r._id,
      )

      return [...prev.slice(0, i), r, ...prev.slice(i + 1)]
    })
    storage.persist(r)
  }

  const handleTotalGamesChange = (e: InputEvent<HTMLInputElement>): void => {
    const value: number | undefined =
      e.currentTarget.value === "" ?
        undefined
      : Number.parseInt(e.currentTarget.value)

    const s: Season = season.update({ totalGames: value })
    storage.persist(s)
    setSeason(s)
  }

  const handleStartSeason: VoidFunction = (): void => {
    try {
      setSeason(seasonManager.start(season))
    } catch (err) {
      setErrors([(err as Error).message])
    }
  }

  const handleUpdateCategory: VoidFunction = (): void => {}

  const handleAddCategory: VoidFunction = (): void => {
    const s: Season = season.addCategory("")

    console.log(s.categories)
    storage.persist(s)
    setSeason(s)
  }

  const handleRemoveCategory = (category: string): void => {
    const s: Season = season.removeCategory(category)

    storage.persist(s)
    setSeason(s)
  }

  return (
    <form className="season-edit-form">
      <h1>{season.name}</h1>
      <h2>{season._id}</h2>
      <section>
        <span>
          <button type="button" onClick={handleDelete}>
            ❌
          </button>
        </span>
        <input value={season.name} onInput={handleNameInput} />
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
          value={season.totalGames ?? ""}
          onInput={handleTotalGamesChange}
        />
        <span>(leave blank for no limit)</span>
      </section>
      <section>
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
      <section>
        <h2>Categories</h2>
        <ul>
          {season.categories.map(
            (category: string, index: number): JSX.Element => {
              return (
                <li>
                  <input
                    onInput={handleUpdateCategory}
                    value={category}
                    key={index}
                  />
                  <button
                    type="button"
                    onClick={(): void => handleRemoveCategory(category)}
                  >
                    ❌
                  </button>
                </li>
              )
            },
          )}
          <li>
            <button type="button" onClick={handleAddCategory}>
              Add Category
            </button>
          </li>
        </ul>
      </section>
      <Errors errors={errors} />
    </form>
  )
}
