import {
  Context,
  createContext,
  JSX,
  ReactNode,
  useContext,
  useEffect,
  useState,
} from "react"

type ContextType = {
  body: HTMLElement | null
  addClassName: (...className: string[]) => void
  removeClassName: (...className: string[]) => void
}

const BodyClassNameContext: Context<ContextType> = createContext<ContextType>({
  body: null,
  addClassName: (): void => {},
  removeClassName: (): void => {},
})

export function useBodyClassName(...className: string[]): ContextType {
  const context: ContextType = useContext(BodyClassNameContext)
  if (context.body === null) {
    throw new Error()
  }

  useEffect((): (() => void) => {
    context.addClassName(...className)

    return () => {
      context.removeClassName(...className)
    }
  }, [className, context])

  return context
}

export function BodyClassNameProvider({
  children,
}: {
  children: ReactNode
}): JSX.Element {
  const [body, setBody] = useState<HTMLElement | null>(null)
  useEffect((): void => {
    setBody(document.body)
  }, [])

  const addClassName = (...className: string[]): void => {
    body?.classList.add(...className)
  }

  const removeClassName = (...className: string[]): void => {
    body?.classList.remove(...className)
  }

  if (body === null) {
    return <>children</>
  }

  return (
    <BodyClassNameContext value={{ body, addClassName, removeClassName }}>
      {children}
    </BodyClassNameContext>
  )
}
