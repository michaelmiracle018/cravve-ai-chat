import {Platform, StyleSheet, View} from 'react-native'
import {Image} from 'expo-image'
import {Entypo, MaterialIcons} from '@expo/vector-icons'
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs'

import {useTheme} from '#/alf'
import {Assets_Images} from './constants/images'
import {type TabsParamList} from './lib/routes/types'
import MarketScreen from './screens/Market'
import QuickTrade from './screens/QuickTrade'
import Quotes from './screens/Quotes'
import Wallet from './screens/Wallet'

// import Colors from '~/constants/Colors'
// import {Icons} from '~/constants/icons'
// import {useAppSelector} from '~/reduxStore/hook'
// import AccountBalanceScreen from '~/screens/Account/AccountBalanceScreen'
// import MarketScreen from '~/screens/Market/Market'
// import Orders from '~/screens/Orders/Orders'
// import Payment from '~/screens/Payments/Payment'
// import QuickTrade from '~/screens/QuickTrade/QuickTrade'
// import Quotes from '~/screens/Quotes/Quotes'
// import {TabsParamList} from '~/types/navigationTypes'

const Tab = createBottomTabNavigator<TabsParamList>()

export default function TabsNavigator() {
  const getUserAccountType = {accountType: 'BUSINESS'}
  const t = useTheme()

  return (
    <Tab.Navigator
      backBehavior="initialRoute"
      screenOptions={{
        headerShown: false,
        lazy: true,
        tabBarShowLabel: true,
        tabBarStyle: [t.atoms.bg, styles.tabBar],
        tabBarHideOnKeyboard: true,
      }}>
      {getUserAccountType?.accountType === 'BUSINESS' && (
        <Tab.Screen
          name="Home"
          getComponent={() => MarketScreen}
          options={{
            tabBarIcon: ({focused}) => (
              <View>
                <Entypo
                  name="home"
                  size={focused ? 20 : 22}
                  color={
                    focused ? t.palette.primary_500 : t.palette.contrast_300
                  }
                />
              </View>
            ),
          }}
        />
      )}

      {getUserAccountType?.accountType === 'INDIVIDUAL' && (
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
      )}
      {getUserAccountType?.accountType === 'INDIVIDUAL' && (
        <Tab.Screen
          name="Home"
          getComponent={() => QuickTrade}
          options={{
            tabBarIcon: ({focused}) => (
              <View>
                <Entypo
                  name="home"
                  size={focused ? 20 : 22}
                  color={
                    focused ? t.palette.primary_500 : t.palette.contrast_300
                  }
                />
              </View>
            ),
          }}
        />
      )}

      {getUserAccountType?.accountType === 'BUSINESS' && (
        <Tab.Screen
          name="Quotes"
          getComponent={() => Quotes}
          options={{
            tabBarIcon: ({focused}) => (
              <View>
                <MaterialIcons
                  name="currency-exchange"
                  size={focused ? 20 : 22}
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
        name="Wallet"
        getComponent={() => Wallet}
        options={{
          tabBarIcon: ({focused}) => (
            <View>
              <Entypo
                name="wallet"
                size={focused ? 19 : 22}
                color={focused ? t.palette.primary_500 : t.palette.contrast_300}
              />
            </View>
          ),
        }}
      />
      {/* 

      <Tab.Screen
        name="Beneficiary"
        getComponent={() => Payment as any}
        options={{
          tabBarIcon: ({focused}) => (
            <View>
              <MaterialIcons
                name="payments"
                size={focused ? 20 : 22}
                color={focused ? '#3C50E0' : Colors.gray}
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
                size={focused ? 19 : 22}
                color={focused ? '#3C50E0' : Colors.gray}
              />
            </View>
          ),
        }}
      />
      */}
    </Tab.Navigator>
  )
}

const styles = StyleSheet.create({
  tabBar: {
    zIndex: 10,
    position: 'absolute',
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
