import { InputEvent, JSX, useState } from "react"

type Props = {
  onSubmit: (input: string) => void
}

export function GameInput({ onSubmit }: Props): JSX.Element {
  const [value, setValue] = useState<string>("")
  const handleSubmit: VoidFunction = (): void => {
    onSubmit(value)
    setValue("")
  }

  const handleInputChange = (e: InputEvent<HTMLInputElement>): void => {
    setValue(e.currentTarget.value)
  }

  return (
    <footer id="game-input">
      <form onSubmit={handleSubmit}>
        <input onInput={handleInputChange} value={value} />
      </form>
    </footer>
  )
}
