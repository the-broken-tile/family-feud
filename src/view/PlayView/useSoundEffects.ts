import buzzSound from "./media/buzzer.mp3"
import successSound from "./media/success.mp3"

const buzz = new Audio(buzzSound)
const success = new Audio(successSound)

const playBuzz: VoidFunction = (): void => {
  buzz.currentTime = 0
  buzz.play()
}
const playSuccess: VoidFunction = (): void => {
  success.currentTime = 1
  success.play()
}

export type SoundEffects = {
  buzz: VoidFunction
  success: VoidFunction
}

export function useSoundEffects(): SoundEffects {
  return { buzz: playBuzz, success: playSuccess }
}
