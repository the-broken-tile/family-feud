import { InputEvent, JSX, useState } from "react"
import { Answer } from "@/model"

type Props = {
  answer: Answer
  index?: number
  onChange?: (answer: Answer) => void
}

export function AnswersView({ answer, onChange, index }: Props): JSX.Element {
  const [alt, setAlt] = useState<string[]>(answer.alt)
  const [text, setText] = useState<string>(answer.text)

  const onAltInput = (e: InputEvent<HTMLInputElement>): void => {
    setAlt(e.currentTarget.value.split(";"))
  }

  const onTextInput = (e: InputEvent<HTMLInputElement>): void => {
    setText(e.currentTarget.value)
  }

  const handleSubmit: VoidFunction = (): void => {
    onChange && onChange(answer.setAlt(alt.map(a => a.trim())).setText(text))
  }

  return (
    <>
      {index !== undefined && <td>{index + 1}</td>}
      <td>
        {onChange ?
          <input value={text} onInput={onTextInput} />
        : <>{text}</>}
      </td>
      <td className="count">{answer.count}</td>
      <td>
        {onChange ?
          <form onSubmit={handleSubmit}>
            <input value={alt.join(";")} onInput={onAltInput} />
            <button type="submit">Save</button>
          </form>
        : <>{alt.join(";")} </>}
      </td>
    </>
  )
}
