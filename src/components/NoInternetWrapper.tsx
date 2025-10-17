import {useEffect, useRef} from 'react'
import NetInfo from '@react-native-community/netinfo'
import {useNavigation} from '@react-navigation/native'
import type React from 'react'

import {type NavigationProp} from '#/lib/routes/types'

interface Props {
  children: React.ReactNode
}

export default function NoInternetWrapper({children}: Props) {
  const navigation = useNavigation<NavigationProp>()
  const wasDisconnected = useRef(false)

  useEffect(() => {
    const unsubscribe = NetInfo.addEventListener(state => {
      const isConnected = !!state.isConnected

      // Go to NoConnection screen when offline
      if (!isConnected && !wasDisconnected.current) {
        wasDisconnected.current = true
        navigation.navigate('NoConnection')
      }

      //   Return when connection is restored
      if (isConnected && wasDisconnected.current) {
        wasDisconnected.current = false
        if (navigation.canGoBack()) {
          navigation.goBack()
        }
      }
    })

    return () => unsubscribe()
  }, [navigation])

  return <>{children}</>
}
