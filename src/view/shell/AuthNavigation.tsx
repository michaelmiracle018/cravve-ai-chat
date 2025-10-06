import {createNavigatorFactory} from '@react-navigation/native'

import ForgotPasswordScreen from '#/screens/Auth/ForgotPassword'
import LoginScreen from '#/screens/Auth/Login/LoginScreen'
import SignUpScreen from '#/screens/Auth/SignUp'
import VerifyNewDeviceLogin from '#/screens/Auth/VerifyNewDeviceLogin'
import Examples from '#/screens/Examples'
import HomeScreen from '#/screens/Home/HomeScreen'
import PinLockScreen from '#/screens/PinLockScreen'
import Languagues from '#/screens/Profile/Languagues'
import PrivacyAndPolicy from '#/screens/Profile/PrivacyAndPolicy'
import TermsAndCondition from '#/screens/Profile/TermsAndCondition'
import SetAppPin from '#/screens/Security/SetAppPin'
import CreateNativeStackNavigator from './CreateNativeStackNavigator'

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
        <Stack.Screen
          name="PinLockScreen"
          getComponent={() => PinLockScreen}
          options={{
            headerShown: false,
          }}
        />
        <Stack.Screen
          name="SetAppPinScreen"
          getComponent={() => SetAppPin}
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
          name="PrivacyAndPolicyScreen"
          getComponent={() => PrivacyAndPolicy}
          options={{
            headerShown: false,
          }}
        />
        <Stack.Screen
          name="TermsAndConditionScreen"
          getComponent={() => TermsAndCondition}
          options={{
            headerShown: false,
          }}
        />

        <Stack.Screen
          name="LanguaguesScreen"
          getComponent={() => Languagues}
          options={{
            headerShown: false,
          }}
        />
      </Stack.Navigator>
    </>
  )
}
