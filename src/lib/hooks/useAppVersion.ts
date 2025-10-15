import {useEffect, useState} from 'react'
import * as Application from 'expo-application'

export function useAppVersion() {
  const [versionInfo, setVersionInfo] = useState<{
    version: null | string
    buildNumber: string | null
  }>({
    version: null,
    buildNumber: null,
  })

  useEffect(() => {
    function getVersionInfo() {
      // Use the correct, cross-platform properties from expo-application
      const nativeApplicationVersion = Application.nativeApplicationVersion
      const nativeBuildVersion = Application.nativeBuildVersion

      setVersionInfo({
        version: nativeApplicationVersion,
        buildNumber: nativeBuildVersion,
      })
    }

    getVersionInfo()
  }, [])

  return versionInfo
}
