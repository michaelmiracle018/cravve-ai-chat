import {createNavigatorFactory} from '@react-navigation/native'

import CreateNativeStackNavigator from './CreateNativeStackNavigator'
import ForgotPasswordScreen from './screens/Auth/ForgotPassword'
import LoginScreen from './screens/Auth/Login/LoginScreen'
import SignUpScreen from './screens/Auth/SignUp'
import VerifyNewDeviceLogin from './screens/Auth/VerifyNewDeviceLogin'
import HomeScreen from './screens/Home/HomeScreen'

export default function AuthNavigation() {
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
          name="VerifyNewDeviceLogin"
          getComponent={() => VerifyNewDeviceLogin}
          options={{
            headerShown: false,
          }}
        />
      </Stack.Navigator>
    </>
  )
}
