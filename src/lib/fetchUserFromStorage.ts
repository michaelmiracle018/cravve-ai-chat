/* eslint-disable react-hooks/exhaustive-deps */
import {useEffect, useState} from 'react'

import {getSecureStorage} from '#/App.native'

export default function useFetchUserFromStorage(key: string) {
  const [storedData, setStoredData] = useState<any>(null)
  const [isLoadingUser, setIsLoadingUser] = useState(false)
  const [error, setError] = useState<Error | null>(null)

  const fetchStoredData = async () => {
    try {
      setIsLoadingUser(true)

      // 🔹 Wait until secure storage is ready
      const secure = await getSecureStorage()
      if (!secure) throw new Error('Secure storage not ready yet')

      const data = await secure.get(key)
      if (data) setStoredData(data)
    } catch (err: any) {
      setError(err)
    } finally {
      setIsLoadingUser(false)
    }
  }

  useEffect(() => {
    fetchStoredData()
  }, [key])

  return {storedData, isLoadingUser, error}
}
