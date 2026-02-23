import { JSX, ReactNode } from "react"
import { generateId } from "@/container"

import "./switch.css"

type Props = {
  label: string
  children: ReactNode
}

export function Switch({ label, children }: Props): JSX.Element {
  const id: string = generateId()

  return (
    <>
      <label htmlFor={`toggle-${id}`}>{label}</label>
      <input type="checkbox" id={`toggle-${id}`} role="switch" />
      <div>{children}</div>
    </>
  )
}
