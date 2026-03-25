import { InputEvent, JSX, RefObject, useRef, useState } from "react"

type Props = {
  onSubmit: (input: string) => boolean
}

export function GameInput({ onSubmit }: Props): JSX.Element {
  const inputRef: RefObject<HTMLInputElement | null> =
    useRef<HTMLInputElement>(null)
  const [value, setValue] = useState<string>("")
  const handleSubmit: VoidFunction = (): void => {
    const submitted: boolean = onSubmit(value)
    if (!submitted) {
      return
    }

    setValue("")
  }

  const focusInput: VoidFunction = (): void => {
    inputRef.current?.focus()
  }

  const handleInputChange = (e: InputEvent<HTMLInputElement>): void => {
    setValue(e.currentTarget.value)
  }

  return (
    <form onSubmit={handleSubmit} id="game-input">
      <input
        autoFocus={true}
        onInput={handleInputChange}
        value={value}
        onBlur={focusInput}
        ref={inputRef}
      />
    </form>
  )
}
