import {createNavigatorFactory} from '@react-navigation/native'

import CreateNativeStackNavigator from './CreateNativeStackNavigator'
import Examples from './screens/Examples'
import MarketOrder from './screens/MarkerOrder.tsx'
import ProfileScreen from './screens/Profile'
import TabsNavigator from './TabsNavigator'
const createMyNavigator = createNavigatorFactory(CreateNativeStackNavigator)
const Stack = createMyNavigator()

export default function MainNavigation() {
  const getUserAccountType = {accountType: 'Business'}
  return (
    <>
      <Stack.Navigator
        initialRouteName={
          getUserAccountType?.accountType === 'BUSINESS'
            ? 'MarketScreen'
            : 'QuickTrade'
        }>
        <Stack.Screen
          name={
            getUserAccountType?.accountType === 'BUSINESS'
              ? 'MarketScreen'
              : 'QuickTrade'
          }
          getComponent={() => TabsNavigator}
          options={{
            headerShown: false,
          }}
        />
        <Stack.Screen
          name="Examples"
          getComponent={() => Examples}
          options={{
            headerShown: false,
          }}
        />
        <Stack.Screen
          name="profileScreen"
          getComponent={() => ProfileScreen}
          options={{
            headerShown: false,
          }}
        />
        <Stack.Screen
          name="MarketOrderScreen"
          getComponent={() => MarketOrder}
          options={{
            headerShown: false,
          }}
        />
      </Stack.Navigator>
    </>
  )
}
