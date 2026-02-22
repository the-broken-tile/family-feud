import { JSX, useState } from "react"
import { useNavigate, useParams } from "react-router"
import { UpdateSeasonForm } from "./UpdateSeasonForm"
import { Season } from "@/model"
import { seasonRepository, storage } from "@/container"

export function EditSeasonView(): JSX.Element {
  const { id } = useParams<{ id: string }>()
  const [season, setSeason] = useState<Season>(seasonRepository.get(id!))
  const navigate = useNavigate()

  const handleDelete: VoidFunction = (): void => {
    storage.delete(season)
    navigate("/settings/seasons")
  }

  const handleUpdate = (s: Season): void => {
    storage.persist(s)
    setSeason(s)
  }

  return (
    <UpdateSeasonForm
      season={season}
      onDelete={handleDelete}
      onUpdate={handleUpdate}
    />
  )
}
