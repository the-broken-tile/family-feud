import { JSX } from "react"
import { RoundDefinition } from "@/model"
import { RoundDefinitionForm } from "@/view/SettingsView/Season/RoundDefinitionForm"

type Props = {
  roundDefinitions: RoundDefinition[]
  onChange: (roundDefinition: RoundDefinition) => void
  onDelete: (roundDefinition: RoundDefinition) => void
}
export function RoundDefinitionEditTable({
  roundDefinitions,
  onChange,
  onDelete,
}: Props): JSX.Element {
  return (
    <table>
      <thead>
        <tr>
          <th>Difficulty</th>
          <th>Number answers</th>
          <th>Score multiplier</th>
          <th>&nbsp;</th>
        </tr>
      </thead>
      <tbody>
        {roundDefinitions.map(
          (definition: RoundDefinition, key: number): JSX.Element => (
            <RoundDefinitionForm
              key={key}
              definition={definition}
              onChange={onChange}
              onDelete={
                roundDefinitions.length === 1 && key === 0 ?
                  undefined
                : onDelete
              }
            />
          ),
        )}
      </tbody>
    </table>
  )
}
