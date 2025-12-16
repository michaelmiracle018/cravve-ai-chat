/* eslint-disable react/no-unstable-nested-components */
import {Platform, StyleSheet, View} from 'react-native'
import {useSafeAreaInsets} from 'react-native-safe-area-context'
import {Image} from 'expo-image'
import {Entypo, FontAwesome, Octicons} from '@expo/vector-icons'
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs'

import {useTheme} from '#/alf'
import {Assets_Images} from './constants/images'
import {type TabsParamList} from './lib/routes/types'
import MarketScreen from './screens/Market'
import Orders from './screens/Orders'
import Quotes from './screens/Quotes'
import Wallet from './screens/Wallet'
import {useAuthStore} from './stores/authStore'

const Tab = createBottomTabNavigator<TabsParamList>()

export default function TabsNavigator() {
  const {getUserAccountType} = useAuthStore()
  const insets = useSafeAreaInsets()
  const t = useTheme()

  return (
    <Tab.Navigator
      backBehavior="initialRoute"
      screenOptions={{
        headerShown: false,
        lazy: true,
        tabBarShowLabel: true,
        tabBarStyle: [
          t.atoms.bg,
          styles.tabBar,
          {
            paddingBottom: insets.bottom,
            height: 45 + insets.bottom,
          },
        ],
        tabBarHideOnKeyboard: true,
      }}>
      <Tab.Screen
        name="Home"
        getComponent={() => Wallet}
        options={{
          tabBarIcon: ({focused}) => (
            <View>
              <Entypo
                name="home"
                size={focused ? 20 : 22}
                color={focused ? t.palette.primary_500 : t.palette.contrast_300}
              />
            </View>
          ),
        }}
      />

      {getUserAccountType?.accountType === 'BUSINESS' && (
        <Tab.Screen
          name="Quotes"
          getComponent={() => Quotes}
          options={{
            tabBarIcon: ({focused}) => (
              <View>
                <Octicons
                  name="megaphone"
                  size={focused ? 18 : 21}
                  color={
                    focused ? t.palette.primary_500 : t.palette.contrast_300
                  }
                />
              </View>
            ),
          }}
        />
      )}

      <Tab.Screen
        name="Market"
        getComponent={() => MarketScreen}
        options={{
          tabBarIcon: ({focused}) => (
            <View>
              <Image
                accessibilityIgnoresInvertColors
                source={Assets_Images.quick_trade}
                style={{
                  width: focused ? 21 : 22,
                  height: focused ? 21 : 22,
                  tintColor: focused
                    ? t.palette.primary_500
                    : t.palette.contrast_300,
                }}
              />
            </View>
          ),
        }}
      />

      <Tab.Screen
        name="Orders"
        getComponent={() => Orders}
        options={{
          tabBarIcon: ({focused}) => (
            <View>
              <FontAwesome
                name="file-text"
                size={focused ? 18 : 21}
                color={focused ? t.palette.primary_500 : t.palette.contrast_300}
              />
            </View>
          ),
        }}
      />
    </Tab.Navigator>
  )
}

const styles = StyleSheet.create({
  tabBar: {
    ...Platform.select({
      ios: {
        height: 70,
      },
      android: {
        height: 60,
        paddingBottom: 15,
      },
    }),
    // backgroundColor: 'white',
  },
})
