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
        // console.warn('JailMonkey: Device can mock location.');
        isFlagged = true
      }

      if (JailMonkey.trustFall()) {
        // console.warn('JailMonkey: trustFall detected a compromise.');
        isFlagged = true
      }

      try {
        const isDebugged: boolean = await JailMonkey.isDebuggedMode()
        if (isDebugged) {
          //   console.warn('JailMonkey: App is running in debug mode.');
          isFlagged = true
        }
      } catch (error) {
        // console.error('JailMonkey: Error checking debug mode:', error);
      }

      setIsCompromised(isFlagged)
    }

    performSecurityChecks()
  }, [])

  return isCompromised
}

export default useJailMonkeySecurity
