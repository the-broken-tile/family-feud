export enum RoundPhase {
  Created = "created", // not started
  Initial = "initial", // the quickest person determines the starting team
  Playing = "playing", // normal round length
  Stealing = "stealing", // after 3 Xs, second team has a chance to steal all the points
  Revealing = "revealing", // after 3 Xs and a steal, if there are still some unrevealed answers
  Finished = "finished", // completed, should move to the next round
}
