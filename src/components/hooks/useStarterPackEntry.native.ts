import React from 'react'

export function useStarterPackEntry() {
  const [ready, setReady] = React.useState(false)

  React.useEffect(() => {
    if (ready) return
    const timeout = setTimeout(() => {
      setReady(true)
    }, 500)
    setReady(true)

    return () => {
      clearTimeout(timeout)
    }
  }, [ready])

  return ready
}
