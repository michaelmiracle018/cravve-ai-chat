import {createNavigatorFactory} from '@react-navigation/native'

import BeneficiaryAccount from '#/screens/BeneficiaryAccount'
import CreatBeneficiaryAccount from '#/screens/BeneficiaryAccount/CreatBeneficiaryAccount'
import Examples from '#/screens/Examples'
import MarketOrder from '#/screens/MarketOrder'
import NoConnectionScreen from '#/screens/NoConnectionScreen'
import Orders from '#/screens/Orders'
import SingleOrderHistoryMerchantReleaseFund from '#/screens/Orders/features/SingleOrderHistoryMerchantReleaseFund'
import OfflinePayment from '#/screens/Orders/OfflinePayment'
import OfflineUpdateSenderNameOrder from '#/screens/Orders/OfflineUpdateSenderNameOrder'
import SingleOrders from '#/screens/Orders/SingleOrders'
import PaymentLink from '#/screens/PaymentLink'
import PinLockScreen from '#/screens/PinLockScreen'
import ProfileScreen from '#/screens/Profile'
import Appearance from '#/screens/Profile/Appearance'
import ChangePassword from '#/screens/Profile/ChangePassword'
import InActivityTimer from '#/screens/Profile/InActivityTimer'
import Languagues from '#/screens/Profile/Languagues'
import UpdatePinScreen from '#/screens/Profile/UpdatePinScreen'
import AutomaticQuote from '#/screens/Quotes/AutomaticQuote'
import CreateQuote from '#/screens/Quotes/CreateQuote'
import EditQuote from '#/screens/Quotes/EditQuote'
import SpecificQuote from '#/screens/Quotes/SpecificQuote'
import AccountBalanceCurrency from '#/screens/Wallet/AccountBalanceCurrency'
import AddFundBankXOF from '#/screens/Wallet/AddFundBankXOF'
import AddFundGHS from '#/screens/Wallet/AddFundGHS'
import AddFundGHSOtp from '#/screens/Wallet/AddFundGHSOtp'
import AddFundNGN from '#/screens/Wallet/AddFundNGN'
import AddFundNGNInformation from '#/screens/Wallet/AddFundNGNInformation'
import AddFundXOFMobileMoneyPage from '#/screens/Wallet/AddFundXOFMobileMoneyPage'
import AddFundCrypto from '#/screens/Wallet/crypto/AddFundCrypto'
import WithdrawalScreenCrypto from '#/screens/Wallet/crypto/WithdrawalScreenCrypto'
import MoveFunds from '#/screens/Wallet/MoveFunds'
import SingleTransaction from '#/screens/Wallet/SingleTransaction'
import TransactionHistory from '#/screens/Wallet/TransactionHistory'
import WithdrawalScreen from '#/screens/Wallet/WithdrawalScreen'
import UserInactivityTimer from '#/components/UserInactivityTimer'
import TabsNavigator from '#/TabsNavigator'
import CreateNativeStackNavigator from './CreateNativeStackNavigator'

const createMyNavigator = createNavigatorFactory(CreateNativeStackNavigator)
const Stack = createMyNavigator()

export default function MainNavigation() {
  return (
    <>
      <UserInactivityTimer>
        <Stack.Navigator initialRouteName={'HomeScreen'}>
          <Stack.Screen
            name={'HomeScreen'}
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
            name="AddFundCryptoScreen"
            getComponent={() => AddFundCrypto}
            options={{
              headerShown: false,
            }}
          />
          <Stack.Screen
            name="WithdrawalScreenCrypto"
            getComponent={() => WithdrawalScreenCrypto}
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
          <Stack.Screen
            name="ChangePasswordScreen"
            getComponent={() => ChangePassword}
            options={{
              headerShown: false,
            }}
          />
          <Stack.Screen
            name="AppearanceScreen"
            getComponent={() => Appearance}
            options={{
              headerShown: false,
              presentation: 'modal',
            }}
          />
          <Stack.Screen
            name="LanguaguesScreen"
            getComponent={() => Languagues}
            options={{
              headerShown: false,
              presentation: 'modal',
            }}
          />

          <Stack.Screen
            name="CreateQuoteScreen"
            getComponent={() => CreateQuote}
            options={{
              headerShown: false,
            }}
          />

          <Stack.Screen
            name="EditQuoteScreen"
            getComponent={() => EditQuote}
            options={{
              headerShown: false,
            }}
          />

          <Stack.Screen
            name="SpecificQuoteScreen"
            getComponent={() => SpecificQuote}
            options={{
              headerShown: false,
            }}
          />

          <Stack.Screen
            name="AutomaticQuoteScreen"
            getComponent={() => AutomaticQuote}
            options={{
              headerShown: false,
            }}
          />

          <Stack.Screen
            name="TransactionHistoryScreen"
            getComponent={() => TransactionHistory}
            options={{
              headerShown: false,
            }}
          />

          <Stack.Screen
            name="SingleTransactionScreen"
            getComponent={() => SingleTransaction}
            options={{
              headerShown: false,
            }}
          />

          <Stack.Screen
            name="MoveFundScreen"
            getComponent={() => MoveFunds}
            options={{
              headerShown: false,
            }}
          />

          <Stack.Screen
            name="WithdrawalScreen"
            getComponent={() => WithdrawalScreen}
            options={{
              headerShown: false,
            }}
          />

          <Stack.Screen
            name="AddFundGHSScreen"
            getComponent={() => AddFundGHS}
            options={{
              headerShown: false,
            }}
          />

          <Stack.Screen
            name="AddFundNGNScreen"
            getComponent={() => AddFundNGN}
            options={{
              headerShown: false,
            }}
          />

          <Stack.Screen
            name="AddFundXOFMobileMoneyPageScreen"
            getComponent={() => AddFundXOFMobileMoneyPage}
            options={{
              headerShown: false,
            }}
          />

          <Stack.Screen
            name="AddFundBankXOFScreen"
            getComponent={() => AddFundBankXOF}
            options={{
              headerShown: false,
            }}
          />
          <Stack.Screen
            name="AddFundGHSOtpScreen"
            getComponent={() => AddFundGHSOtp}
            options={{
              headerShown: false,
            }}
          />

          <Stack.Screen
            name="AddFundNGNInformationScreen"
            getComponent={() => AddFundNGNInformation}
            options={{
              headerShown: false,
            }}
          />

          <Stack.Screen
            name="BeneficiaryAccountScreen"
            getComponent={() => BeneficiaryAccount}
            options={{
              headerShown: false,
            }}
          />

          <Stack.Screen
            name="CreatBeneficiaryAccountScreen"
            getComponent={() => CreatBeneficiaryAccount}
            options={{
              headerShown: false,
            }}
          />
          <Stack.Screen
            name="OrdersScreen"
            getComponent={() => Orders}
            options={{
              headerShown: false,
            }}
          />

          <Stack.Screen
            name="SingleOrdersScreen"
            getComponent={() => SingleOrders}
            options={{
              headerShown: false,
            }}
          />
          <Stack.Screen
            name="AccountBalanceCurrencyScreen"
            getComponent={() => AccountBalanceCurrency}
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
            name="UpdatePinScreen"
            getComponent={() => UpdatePinScreen}
            options={{
              headerShown: false,
            }}
          />
          <Stack.Screen
            name="OfflinePaymentScreen"
            getComponent={() => OfflinePayment}
            options={{
              headerShown: false,
            }}
          />
          <Stack.Screen
            name="PaymentLinkScreen"
            getComponent={() => PaymentLink}
            options={{
              headerShown: false,
            }}
          />

          <Stack.Screen
            name="OfflineUpdateSenderNameOrderScreen"
            getComponent={() => OfflineUpdateSenderNameOrder}
            options={{
              headerShown: false,
            }}
          />

          <Stack.Screen
            name="SingleOrderHistoryMerchantReleaseFundScreen"
            getComponent={() => SingleOrderHistoryMerchantReleaseFund}
            options={{
              headerShown: false,
            }}
          />
          <Stack.Screen
            name="NoConnection"
            component={NoConnectionScreen}
            options={{headerShown: false}}
          />

          <Stack.Screen
            name="InActivityTimerScreen"
            component={InActivityTimer}
            options={{headerShown: false, presentation: 'modal'}}
          />
        </Stack.Navigator>
      </UserInactivityTimer>
    </>
  )
}
