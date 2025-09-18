import {createNavigatorFactory} from '@react-navigation/native'

import CreateNativeStackNavigator from './CreateNativeStackNavigator'
import ForgotPasswordScreen from './screens/Auth/ForgotPassword'
import LoginScreen from './screens/Auth/Login/LoginScreen'
import SignUpScreen from './screens/Auth/SignUp'
import Examples from './screens/Examples'
import HomeScreen from './screens/Home/HomeScreen'

const AuthorizedNavigation = () => {
  const createMyNavigator = createNavigatorFactory(CreateNativeStackNavigator)

  const Stack = createMyNavigator()

  return (
    <>
      <Stack.Navigator initialRouteName="HomeScreen">
        <Stack.Screen
          name="HomeScreen"
          getComponent={() => HomeScreen}
          options={{
            headerShown: false,
          }}
        />

        <Stack.Screen
          name="LoginScreen"
          getComponent={() => LoginScreen}
          options={{
            headerShown: false,
          }}
        />
        <Stack.Screen
          name="ForgotPasswordScreen"
          getComponent={() => ForgotPasswordScreen}
          options={{
            headerShown: false,
          }}
        />
        <Stack.Screen
          name="SignUpScreen"
          getComponent={() => SignUpScreen}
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
      </Stack.Navigator>
    </>
  )
}

export default function Navigation() {
  return (
    <>
      <AuthorizedNavigation />
    </>
  )
}
