import {type NavigationState, type PartialState} from '@react-navigation/native'
import {type NativeStackNavigationProp} from '@react-navigation/native-stack'
import {
  type QueryObserverResult,
  type RefetchOptions,
} from '@tanstack/react-query'

import {
  type NumberDecimal,
  type Orederprops,
  type SchedulerProps,
  type WithdrawalChargesProps,
} from '#/types'

export type {NativeStackScreenProps} from '@react-navigation/native-stack'
type DeviceInfoProps = {
  deviceOS: string
  deviceName: string | null
  deviceId: string | null
}
export type CommonNavigatorParams = {
  WithdrawalScreenCrypto: {
    name: string
    currencyName: string | any
    amount: string | undefined
    walletId: string
    // paymentChannel?: string
  }
  AddFundXOFOrangeOTP: {
    data?: null
    message?: string
    otp?: boolean
    transactionId?: string
    amount?: number
    bankCode?: string
    accountNumber?: string
    walletId?: string
  }
  AddFundCryptoScreen: {
    currencyName: string | any
    amount: string | undefined
    walletId: string
    paymentChannel?: string
  }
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
  MarketOrderScreen: {
    _id: string
    // tradeType: string
    targetCurrency?: string
    tradingCurrency?: string
    currencyRateDisplay: {
      targetRateCurrency: string
      tradingRateCurrency: string
    }
  }
  profileScreen: undefined
  InActivityTimerScreen: undefined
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
  SingleTransactionScreen: {id: string; routeName?: string}
  MoveFundScreen: {
    currencyName: string
    amount: string | undefined
    walletId: string
    paymentChannel?: string
    fromWalletId: string
    toWalletId: string | undefined
    walletType: string
    isCrypto?: boolean
    currencyShortHand: string | any
    roundFlagURL: string
  }
  WithdrawalScreen: {
    name: string
    currencyName: string
    amount: string | undefined
    walletId: string
    paymentChannel?: string
    roundFlagURL: string
  }
  AddFundGHSScreen: {
    currencyName: string
    amount: string | number
    walletId: string
    paymentChannel?: string
    roundFlagURL?: string
  }
  AddFundNGNScreen: {
    currencyName: string
    amount: string | undefined
    walletId: string
    paymentChannel?: string
  }
  AddFundXOFMobileMoneyPageScreen: {
    currencyName: string
    amount: string | number
    walletId: string
    paymentChannel?: string
  }
  WithdrawalInfornationScreen: {
    newCalculatedCharges: WithdrawalChargesProps
    watchAmount: string | undefined
    walletId: string
    amount: string | undefined | any
    reset: () => void
    watchPaymentMethod: string
  }
  AddFundBankXOFScreen: {
    currencyName: string
    amount: string | number
    walletId: string
    paymentChannel?: string
  }
  AddFundGHSOtpScreen: {
    data?: null
    message?: string
    otp?: boolean
    transactionId?: string
    amount?: number
    bankCode?: string
    accountNumber?: string
    walletId?: string
  }
  AddFundNGNInformationScreen: {
    walletId: string
  }
  BeneficiaryAccountScreen: undefined
  CreatBeneficiaryAccountScreen: {
    currencyName: string | undefined
    routeFrom: string
  }
  OrdersScreen: undefined
  SingleOrdersScreen: {
    loginUserID: string | undefined
    _id: string
    routeFrom: string
  }
  AccountBalanceCurrencyScreen: {
    showBalance: boolean
    _id: string
    currency: string
    currentBalance: NumberDecimal
    loginUserID: string | undefined
    accountType: string | undefined
    flagEmoji: any
    currencyShortHand: string
    symbol: string
    walletType?: string
    fromWalletId?: string
    toWalletId?: string | undefined
    accountReference: string | undefined | null
    roundFlagURL: string
    isCrypto?: boolean
  }
  Market: undefined
  PinLockScreen: undefined
  SetAppPinScreen: {
    userID: string | undefined
  }
  UpdatePinScreen: undefined
  OfflinePaymentScreen: {
    refetchSingleOrder: (
      options?: RefetchOptions | undefined,
    ) => Promise<QueryObserverResult<any, Error>>
    id: string
    singleOrderData: Orederprops
  }
  OfflineUpdateSenderNameOrderScreen: {
    id: string
    setUpdatedData: (value: Orederprops) => void
  }
  SingleOrderHistoryMerchantReleaseFundScreen: {
    refetchSingleOrder: (
      options?: RefetchOptions | undefined,
    ) => Promise<QueryObserverResult<any, Error>>
    id: string
    singleOrderData: Orederprops
  }
  SpecificQuoteScreen: {id: string}
  NoConnection: undefined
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
  HomeScreen: undefined
}
export type TabsParamList = {
  Beneficiary: undefined
  Quotes: undefined
  Orders: undefined
  Wallet: undefined
  'Quick Trade': undefined
  Home: undefined
  Market: undefined
  Text: undefined
  Examples: undefined
}
// NOTE
// this isn't strictly correct but it should be close enough
// a TS wizard might be able to get this 100%
// -prf
export type NavigationProp = NativeStackNavigationProp<AllNavigatorParams>
export type RootStackParamList = NativeStackNavigationProp<any>

export type State =
  | NavigationState
  | Omit<PartialState<NavigationState>, 'stale'>

export type RouteParams = Record<string, string>
export type MatchResult = {params: RouteParams}
export type Route = {
  match: (path: string) => MatchResult | undefined
  build: (params?: Record<string, any>) => string
}
