import { JSX, ReactNode } from "react"
import { v4 } from "uuid"

import "./switch.css"

type Props = {
  label: string
  children: ReactNode
}

export function Switch({ label, children }: Props): JSX.Element {
  const id: string = v4()

  return (
    <>
      <label htmlFor={`toggle-${id}`}>{label}</label>
      <input type="checkbox" id={`toggle-${id}`} role="switch" />
      {children}
    </>
  )
}
