import {type NavigationState, type PartialState} from '@react-navigation/native'
import {type NativeStackNavigationProp} from '@react-navigation/native-stack'

import {type SchedulerProps} from '#/types'

export type {NativeStackScreenProps} from '@react-navigation/native-stack'
type DeviceInfoProps = {
  deviceOS: string
  deviceName: string | null
  deviceId: string | null
}
export type CommonNavigatorParams = {
  LoginScreen: undefined
  Examples: undefined
  ForgotPasswordScreen: undefined
  SignUpScreen: undefined
  VerifyNewDeviceLogin: {
    pinId?: string
    deviceInfo?: DeviceInfoProps
    phone: string | undefined
    email: string | undefined
    password?: string
  }
  CreatePaymentType: {currencyName: string; routeFrom: string}
  MarketOrderScreen: undefined
  profileScreen: undefined
  ChangePasswordScreen: undefined
  AppearanceScreen: undefined
  PrivacyAndPolicyScreen: undefined
  TermsAndConditionScreen: undefined
  LanguaguesScreen: undefined
  CreateQuoteScreen: undefined
  EditQuoteScreen: {
    tradingCurrency: string
    id: string
    targetCurrency: string
    tradingCurrencyRate: string
    targetCurrencyRate: string
    min: string
    max: string
    tradeType: string
    bankName: string
    accountNumber: string
    amountRangeCurrencyName: string
    payId: string
    currencyRateDisplay: {
      targetRateCurrency: string
      tradingRateCurrency: string
    }
  }
  AutomaticQuoteScreen: {id: string; scheduler: SchedulerProps}
  TransactionHistoryScreen: undefined
  SingleTransactionScreen: {id: string}
  MoveFundScreen: undefined
  WithdrawalScreen: {name: string}
  AddFundGHSScreen: undefined
  AddFundNGNScreen: undefined
  AddFundXOFMobileMoneyPageScreen: undefined
  AddFundBankXOFScreen: undefined
  AddFundGHSOtpScreen: undefined
  AddFundNGNInformationScreen: undefined
  BeneficiaryAccountScreen: undefined
  CreatBeneficiaryAccountScreen: {
    currencyName: string | undefined
    routeFrom: string
  }
  OrdersScreen: undefined
  SingleOrdersScreen: {loginUserID: string; _id: string; routeFrom: string}
  AccountBalanceCurrencyScreen: undefined
  Market: undefined
  PinLockScreen: undefined
  SetAppPinScreen: {
    userID: string | undefined
  }
  UpdatePinScreen: undefined
  OfflinePaymentScreen: undefined
  OfflineUpdateSenderNameOrderScreen: undefined
  SpecificQuoteScreen: {id: string}
}

export type BottomTabNavigatorParams = CommonNavigatorParams & {
  HomeTab: undefined
  SearchTab: undefined
  NotificationsTab: undefined
  MyProfileTab: undefined
  MessagesTab: undefined
}

export type AllNavigatorParams = CommonNavigatorParams & {
  HomeTab: undefined
  Home: undefined
  SearchTab: undefined
  Search: {q?: string}
  Feeds: undefined
  NotificationsTab: undefined
  Notifications: undefined
  MyProfileTab: undefined
  MessagesTab: undefined
  Messages: {animation?: 'push' | 'pop'}
}
export type TabsParamList = {
  Beneficiary: undefined
  Quotes: undefined
  Orders: undefined
  Wallet: undefined
  'Quick Trade': undefined
  Home: undefined
  Market: undefined
}
// NOTE
// this isn't strictly correct but it should be close enough
// a TS wizard might be able to get this 100%
// -prf
export type NavigationProp = NativeStackNavigationProp<AllNavigatorParams>

export type State =
  | NavigationState
  | Omit<PartialState<NavigationState>, 'stale'>

export type RouteParams = Record<string, string>
export type MatchResult = {params: RouteParams}
export type Route = {
  match: (path: string) => MatchResult | undefined
  build: (params?: Record<string, any>) => string
}
