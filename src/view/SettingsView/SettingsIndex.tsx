import { ChangeEvent, JSX, useState } from "react"
import { Link, Route, Routes } from "react-router"
import { QuestionsIndexView } from "./Question"
import { SeasonsIndexView } from "./Season"
import { Theme, ThemeView } from "./Theme"
import "./settings.css"
import { settings } from "@/container"
import { SoundEffects, useSoundEffects } from "@/view/PlayView/useSoundEffects"

export function SettingsIndex(): JSX.Element {
  const [debug, setDebug] = useState(settings.get<boolean>("debug") ?? false)
  const soundEffects: SoundEffects = useSoundEffects()
  const onDebugChange = (e: ChangeEvent<HTMLInputElement>): void => {
    setDebug(e.currentTarget.checked)
    settings.set<boolean>("debug", e.currentTarget.checked)
  }

  const playSuccess: VoidFunction = () => {
    soundEffects.success()
  }

  const playFail: VoidFunction = () => {
    soundEffects.buzz()
  }

  return (
    <>
      <nav>
        <Link to="/settings/questions">Questions</Link>
        <Link to="/settings/seasons">Seasons</Link>
        <Link to="/settings/themes">Themes</Link>
      </nav>
      <section>
        <input
          id="debug"
          onChange={onDebugChange}
          type="checkbox"
          checked={debug}
        />
        <label htmlFor="debug">Debug</label>
      </section>
      <section>
        <h3>Soundboard</h3>
        <ul>
          <button type="button" onClick={playSuccess}>
            ✅
          </button>
          <button type="button" onClick={playFail}>
            ❌
          </button>
        </ul>
      </section>
      <Routes>
        <Route path="questions/*" Component={QuestionsIndexView} />
        <Route path="seasons/*" Component={SeasonsIndexView} />
        <Route path="themes/*" Component={ThemeView} />
      </Routes>
    </>
  )
}
