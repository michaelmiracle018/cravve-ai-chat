import { useEffect,useState } from 'react'

import MainNavigation from './main-navigation'


// import AsyncStorage from '@react-native-async-storage/async-storage' // Example token lookup

export default function Navigation() {
  const [authState, setAuthState] = useState({
    isAuthenticated: false,
    isLoading: true,
  })

  useEffect(() => {
    async function bootstrapAuthStatus() {
      try {
        // Look up your saved JWT token or session status here
        // const token = await AsyncStorage.getItem('userToken')
        const token = true // Fallback placeholder
        
        setAuthState({
          isAuthenticated: token !== null,
          isLoading: false,
        })
      } catch (error) {
        // If checking storage fails, default to logged out
        setAuthState({ isAuthenticated: false, isLoading: false })
      }
    }

    bootstrapAuthStatus()
  }, [])

  return (
    // Pass the reactive state values right into your AuthNavigation component layout props
    <MainNavigation 
      isAuthenticated={authState.isAuthenticated} 
      isLoading={authState.isLoading} 
    />
  )
}