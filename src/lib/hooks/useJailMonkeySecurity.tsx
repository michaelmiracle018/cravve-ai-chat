import {useEffect, useState} from 'react'
import JailMonkey from 'jail-monkey'

const useJailMonkeySecurity = (): boolean => {
  const [isCompromised, setIsCompromised] = useState<boolean>(false)

  useEffect(() => {
    const performSecurityChecks = async () => {
      let isFlagged: boolean = false

      if (JailMonkey.isJailBroken()) {
        isFlagged = true
      }

      if (JailMonkey.canMockLocation()) {
        isFlagged = true
      }

      if (JailMonkey.trustFall()) {
        isFlagged = true
      }

      try {
        const isDebugged: boolean = await JailMonkey.isDebuggedMode()
        if (isDebugged) {
          isFlagged = true
        }
      } catch (error) {}

      setIsCompromised(isFlagged)
    }

    performSecurityChecks()
  }, [])

  return isCompromised
}

export default useJailMonkeySecurity
