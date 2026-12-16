import * as React from "react"

const subscribe = () => () => {}

/** True after hydration. Date demos render on the client only, so "today" is the reader's today, not the build day's. */
export function useMounted() {
  return React.useSyncExternalStore(
    subscribe,
    () => true,
    () => false
  )
}
