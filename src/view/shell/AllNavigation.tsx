import {type ReactNode} from 'react'
// import {type NotificationClickEvent, OneSignal} from 'react-native-onesignal'
// import Constants from 'expo-constants'
// import * as Linking from 'expo-linking'
import {NavigationContainer} from '@react-navigation/native'

interface Props {
  children: ReactNode
}

// Replace with your actual OneSignal App ID from app.config.ts
// const oneSignalAppId = Constants.expoConfig?.extra?.oneSignalAppId
// const prefix = Linking.createURL('/')

// // Define your deep linking configuration
// const linking = {
//   prefixes: [prefix, 'sendafrika://'],
//   config: {
//     screens: {
//       Home: 'home',
//       Profile: 'profile/:id',
//       SingleOrdersScreen: 'orders/:_id',
//     },
//   },
// }

export default function AllNavigation({children}: Props) {
  // const isInitialized = useRef(false)

  // const handleNotificationClick = (event: NotificationClickEvent) => {
  //   const {launchURL, additionalData} = event.notification
  //   if (launchURL) {
  //     let fullUrl = launchURL

  //     if (additionalData) {
  //       const typedAdditionalData = additionalData as Record<string, string>
  //       const queryParams = new URLSearchParams(typedAdditionalData).toString()
  //       fullUrl = `${fullUrl}?${queryParams}`
  //     }

  //     Linking.openURL(fullUrl)
  //   }
  // }
  // useEffect(() => {
  //   if (isInitialized.current) return
  //   isInitialized.current = true

  //   if (!oneSignalAppId) {
  //     console.error('OneSignal App ID is not defined in app.config.ts')
  //     return
  //   }

  //   OneSignal.initialize(oneSignalAppId)
  //   OneSignal.Notifications.requestPermission(true)

  //   OneSignal.Notifications.addEventListener('click', handleNotificationClick)

  //   const handleInitialUrl = async () => {
  //     const initialUrl = await Linking.getInitialURL()
  //     if (initialUrl) {
  //       // console.log('Linking: App opened with URL:', initialUrl)
  //     }
  //   }

  //   handleInitialUrl()

  //   return () => {
  //     OneSignal.Notifications.removeEventListener(
  //       'click',
  //       handleNotificationClick,
  //     )
  //   }
  // }, [])
  return <NavigationContainer>{children}</NavigationContainer>
}
