import { InputEvent, JSX, useEffect, useState } from "react"
import { useNavigate, useParams } from "react-router"
import { RoundDefinition, Season } from "@/model"
import {
  roundDefinitionRepository,
  seasonRepository,
  storage,
} from "@/container"
import { RoundDefinitionEditTable } from "@/view/SettingsView/Season/RoundDefinitionEditTable"
import { VoidFunction } from "@/types"

export function EditSeasonView(): JSX.Element {
  const { id } = useParams<{ id: string }>()
  const [season, setSeason] = useState<Season>(seasonRepository.get(id!))
  const [name, setName] = useState<string>(season.name)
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
    storage.delete(season)
    storage.delete(roundDefinitions) // @todo assert these are deleted
    storage.removeManyToMany(season)
    navigate("/settings/seasons")
  }

  const handleNameInput = (e: InputEvent<HTMLInputElement>): void => {
    setName(e.currentTarget.value)
  }

  const handleSubmit: VoidFunction = (): void => {
    const s: Season = season.setName(name)
    storage.persist(s)
    storage.persist(roundDefinitions)
    // @todo removing doesn't work properly, stays in cache, but is unreachable.
    storage.removeManyToMany(
      season,
      definitionsToDelete.map(d => d._id),
    )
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

  return (
    <form className="season-edit-form" onSubmit={handleSubmit}>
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
        <button type="submit">Save</button>
      </section>
    </form>
  )
}
