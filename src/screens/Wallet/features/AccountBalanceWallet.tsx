/* eslint-disable react-hooks/exhaustive-deps */
import {useEffect, useMemo} from 'react'
import {ScrollView, TouchableOpacity, View} from 'react-native'
import {Image} from 'expo-image'
import {msg, Trans} from '@lingui/macro'
import {useLingui} from '@lingui/react'
import {useNavigation} from '@react-navigation/native'
import {useQuery} from '@tanstack/react-query'

import {HITSLOP_20} from '#/lib/constants'
import {type NavigationProp} from '#/lib/routes/types'
import {atoms as a, useTheme} from '#/alf'
import {Button, ButtonText} from '#/components/Button'
import * as ToggleButton from '#/components/forms/ToggleButton'
import {useRefreshOnFocus} from '#/components/hooks/useRefreshOnFocus'
import {Eye_Stroke2_Corner0_Rounded as Eye} from '#/components/icons/Eye'
import {EyeSlash_Stroke2_Corner0_Rounded as EyeSlash} from '#/components/icons/EyeSlash'
import {Skeleton} from '#/components/Skeleton'
import {Text} from '#/components/Typography'
import {Feather} from '#/constants/icons'
import {Assets_Images} from '#/constants/images'
import {ACCOUNT_BALANCES} from '#/query-data/querykeys'
import {serviceGetAccountBalances} from '#/services/accounts.balance.services'
import {useAuthStore} from '#/stores/authStore'
import {useWalletStore} from '#/stores/walletStore'
import {type AccountBalanceProps, type NumberDecimal} from '#/types'
import {addCommas} from '#/utils/addCommas'
import withdrawalCountriesJson from '../../../../assets/countries/withdrawalCountries.json'

interface AccountProps {
  _id: string
  currency: string
  currentBalance: NumberDecimal | any
  flagEmoji: string
  currencyShortHand: string
  symbol: string
  walletType: string
  accounts: AccountBalanceProps[]
  accountReference: string | undefined | null
}

export default function AccountBalanceWallet() {
  const {getUserAccountType} = useAuthStore()
  const {
    showBalance,
    setSelectAccountType,
    selectAccountType,
    toggleBalance,
    setAccount,
  } = useWalletStore()

  const t = useTheme()
  const {_} = useLingui()
  const navigation = useNavigation<NavigationProp>()

  // ?  FETCH USER INFORmATION
  const {
    isLoading,
    data: balanceData,
    refetch,
  } = useQuery({
    queryKey: [ACCOUNT_BALANCES],
    queryFn: () => serviceGetAccountBalances(),
  })

  const newAccountBalanceData = useMemo(() => {
    return (
      balanceData?.map((balance: AccountBalanceProps) => {
        const flag = withdrawalCountriesJson?.find(
          f => f?.currencyShortHand === balance?.currency,
        )
        return {...balance, ...flag} as any
      }) || []
    )
  }, [balanceData, withdrawalCountriesJson])

  const newBusinessAccountData = useMemo(() => {
    return (
      newAccountBalanceData?.filter(
        (item: AccountBalanceProps) => item?.walletType === selectAccountType,
      ) || []
    )
  }, [selectAccountType, newAccountBalanceData])

  const openBalanceModalBusiness = ({
    accountReference,
    _id,
    currency,
    currentBalance,
    flagEmoji,
    currencyShortHand,
    symbol,
    walletType,
    accounts,
  }: AccountProps) => {
    const otherAccount = accounts?.find(account => account?._id !== _id)
    const toWalletId = otherAccount?._id

    navigation.navigate('AccountBalanceCurrencyScreen', {
      showBalance,
      _id,
      currency,
      currentBalance,
      loginUserID: getUserAccountType?.userID,
      accountType: getUserAccountType?.accountType,
      flagEmoji,
      currencyShortHand,
      symbol,
      walletType,
      fromWalletId: _id,
      toWalletId,
      accountReference,
    })
  }

  const openBalanceModalIndividual = ({
    accountReference,
    _id,
    currency,
    currentBalance,
    flagEmoji,
    currencyShortHand,
    symbol,
    walletType,
  }: AccountBalanceProps) => {
    navigation.navigate('AccountBalanceCurrencyScreen', {
      showBalance,
      _id,
      currency,
      currentBalance,
      loginUserID: getUserAccountType?.userID,
      accountType: getUserAccountType?.accountType,
      flagEmoji,
      currencyShortHand,
      symbol,
      walletType,
      accountReference,
    })
  }

  useEffect(() => {
    if (newAccountBalanceData.length > 0) {
      const foundAccount = newAccountBalanceData.find(
        (itm: AccountBalanceProps) =>
          itm.currency === 'NGN' && itm.walletType === 'MAIN_WALLET',
      )
      if (foundAccount) setAccount(foundAccount)
    }
  }, [newAccountBalanceData])

  useRefreshOnFocus(refetch)

  return (
    <View>
      <View
        style={[
          a.px_lg,
          a.flex_row,
          a.justify_between,
          a.align_center,
          a.mb_md,
        ]}>
        <View style={[a.flex_row, a.align_center, a.gap_sm]}>
          <Text style={[a.font_bold, a.text_lg]}>
            <Trans>Account Balance</Trans>
          </Text>
          <View>
            <Button
              style={[
                a.justify_center,
                a.align_center,
                a.rounded_full,
                {
                  backgroundColor: t.palette.contrast_25,
                  width: 35,
                  height: 35,
                },
              ]}
              testID="wallet"
              label={_(msg`wallet`)}
              hitSlop={HITSLOP_20}
              color="secondary"
              size="small"
              onPress={toggleBalance}>
              {showBalance ? (
                <EyeSlash size="md" style={[{color: t.palette.contrast_900}]} />
              ) : (
                <Eye size="md" style={[{color: t.palette.contrast_900}]} />
              )}
            </Button>
          </View>
        </View>
        <View>
          <Button
            style={[{backgroundColor: t.palette.contrast_50}]}
            size="small"
            color="secondary"
            label={`customer care`}
            shape="square"
            onPress={() => {
              refetch()
            }}>
            <Feather
              name="refresh-cw"
              size={15}
              style={[t.atoms.text_contrast_high]}
            />
          </Button>
        </View>
      </View>
      {isLoading ? (
        <View style={[a.flex_row]}>
          {[1, 2, 3].map(item => (
            <View key={item} style={[a.px_lg, a.mb_md]}>
              <Skeleton
                style={{
                  width: 150,
                  height: 130,
                  borderRadius: 20,
                }}
              />
            </View>
          ))}
        </View>
      ) : getUserAccountType?.accountType === 'BUSINESS' ? (
        <View style={[a.px_lg, a.mb_md]}>
          <View>
            <View style={[a.gap_sm, a.mt_sm, a.mb_3xl]}>
              <ToggleButton.Group
                label={_(msg`Auth mode`)}
                values={[selectAccountType]}
                onChange={([value]) => setSelectAccountType(value)}>
                <ToggleButton.Button
                  name="TRADING_WALLET"
                  label={_(msg`TRADING_WALLET`)}>
                  <ToggleButton.ButtonText>
                    <Trans>Trading Account</Trans>
                  </ToggleButton.ButtonText>
                </ToggleButton.Button>
                <ToggleButton.Button
                  name="MAIN_WALLET"
                  label={_(msg`MAIN_WALLET`)}>
                  <ToggleButton.ButtonText>
                    <Trans>Main Account</Trans>
                  </ToggleButton.ButtonText>
                </ToggleButton.Button>
              </ToggleButton.Group>
            </View>

            <ScrollView horizontal showsHorizontalScrollIndicator={false}>
              {newBusinessAccountData?.map(
                ({
                  accountReference,
                  _id,
                  currency,
                  currentBalance,
                  flagEmoji,
                  currencyShortHand,
                  symbol,
                  walletType,
                }: AccountBalanceProps) => {
                  const accountBalance =
                    Number(currentBalance?.$numberDecimal) === 0
                      ? '0.00'
                      : addCommas(Number(currentBalance?.$numberDecimal))
                  return (
                    <TouchableOpacity
                      key={_id}
                      accessibilityRole="button"
                      style={[
                        a.rounded_md,
                        a.px_md,
                        a.mr_xl,
                        a.pb_xs,
                        {
                          backgroundColor: t.palette.contrast_25,
                          height: 150,
                          width: 190,
                        },
                      ]}
                      activeOpacity={1}
                      onPress={() => {
                        const accounts = newAccountBalanceData.filter(
                          (item: AccountBalanceProps) =>
                            item.currency === currency,
                        )
                        openBalanceModalBusiness({
                          accountReference,
                          _id,
                          currency,
                          currentBalance,
                          flagEmoji,
                          currencyShortHand,
                          symbol,
                          walletType,
                          accounts,
                        })
                      }}>
                      <View
                        style={[
                          a.flex_col,
                          a.justify_between,
                          a.flex_1,
                          a.align_start,
                        ]}>
                        <View style={[a.flex_row, a.align_center, a.gap_sm]}>
                          {currencyShortHand === 'XOF' ||
                          currencyShortHand === 'XAF' ? (
                            <View
                              style={[
                                a.rounded_sm,
                                a.justify_center,
                                a.align_center,
                                a.mt_md,
                                {
                                  width: 37,
                                  height: 38,
                                  backgroundColor: t.palette.positive_700,
                                },
                              ]}>
                              <Image
                                accessibilityIgnoresInvertColors
                                source={Assets_Images.xof_img}
                                style={{
                                  width: 30,
                                  height: 30,
                                }}
                              />
                            </View>
                          ) : currencyShortHand === 'NGN' ? (
                            <View
                              style={[
                                a.justify_center,
                                a.align_center,
                                a.mt_md,
                                {
                                  width: 40,
                                  height: 35,
                                },
                              ]}>
                              <Image
                                accessibilityIgnoresInvertColors
                                source={Assets_Images.NG_img}
                                style={[
                                  a.rounded_sm,
                                  {
                                    width: 35,
                                    height: 35,
                                  },
                                ]}
                              />
                            </View>
                          ) : currencyShortHand === 'GHS' ? (
                            <View
                              style={[
                                a.justify_center,
                                a.align_center,
                                a.mt_md,
                                {
                                  width: 40,
                                  height: 35,
                                },
                              ]}>
                              <Image
                                accessibilityIgnoresInvertColors
                                source={Assets_Images.GH_img}
                                style={[
                                  a.rounded_sm,
                                  {
                                    width: 35,
                                    height: 35,
                                  },
                                ]}
                              />
                            </View>
                          ) : null}
                          <ButtonText
                            style={[
                              a.font_bold,
                              a.text_lg,
                              currencyShortHand === 'XOF' ||
                              currencyShortHand === 'XAF'
                                ? a.mt_sm
                                : null,
                            ]}>
                            {currency}
                          </ButtonText>
                        </View>
                        <View style={[a.flex_row, a.gap_xs, a.align_center]}>
                          <Text style={[a.text_xl, a.font_heavy]}>
                            {showBalance ? accountBalance : '*****'}
                          </Text>
                        </View>
                      </View>
                    </TouchableOpacity>
                  )
                },
              )}
            </ScrollView>
          </View>
        </View>
      ) : getUserAccountType?.accountType === 'INDIVIDUAL' ? (
        <View style={[a.px_lg, a.mb_md]}>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            {newAccountBalanceData?.map(
              ({
                accountReference,
                _id,
                currency,
                currentBalance,
                flagEmoji,
                currencyShortHand,
                symbol,
                walletType,
              }: AccountBalanceProps) => {
                const accountBalance =
                  Number(currentBalance?.$numberDecimal) === 0
                    ? '0.00'
                    : addCommas(Number(currentBalance?.$numberDecimal))
                return (
                  <TouchableOpacity
                    key={_id}
                    accessibilityRole="button"
                    style={[
                      a.rounded_md,
                      a.px_md,
                      a.mr_xl,
                      a.pb_xs,
                      {
                        backgroundColor: t.palette.contrast_25,
                        height: 150,
                        width: 190,
                      },
                    ]}
                    activeOpacity={1}
                    onPress={() =>
                      openBalanceModalIndividual({
                        accountReference,
                        _id,
                        currency,
                        currentBalance,
                        flagEmoji,
                        currencyShortHand,
                        symbol,
                        walletType,
                      })
                    }>
                    <View
                      style={[
                        a.flex_col,
                        a.justify_between,
                        a.flex_1,
                        a.align_start,
                      ]}>
                      <View style={[a.flex_row, a.align_center, a.gap_sm]}>
                        {currencyShortHand === 'XOF' ||
                        currencyShortHand === 'XAF' ? (
                          <View
                            style={[
                              a.rounded_sm,
                              a.justify_center,
                              a.align_center,
                              a.mt_md,
                              {
                                width: 37,
                                height: 38,
                                backgroundColor: t.palette.positive_700,
                              },
                            ]}>
                            <Image
                              accessibilityIgnoresInvertColors
                              source={Assets_Images.xof_img}
                              style={{
                                width: 30,
                                height: 30,
                              }}
                            />
                          </View>
                        ) : currencyShortHand === 'NGN' ? (
                          <View
                            style={[
                              a.justify_center,
                              a.align_center,
                              a.mt_md,
                              {
                                width: 40,
                                height: 35,
                              },
                            ]}>
                            <Image
                              accessibilityIgnoresInvertColors
                              source={Assets_Images.NG_img}
                              style={[
                                a.rounded_sm,
                                {
                                  width: 35,
                                  height: 35,
                                },
                              ]}
                            />
                          </View>
                        ) : currencyShortHand === 'GHS' ? (
                          <View
                            style={[
                              a.justify_center,
                              a.align_center,
                              a.mt_md,
                              {
                                width: 40,
                                height: 35,
                              },
                            ]}>
                            <Image
                              accessibilityIgnoresInvertColors
                              source={Assets_Images.GH_img}
                              style={[
                                a.rounded_sm,
                                {
                                  width: 35,
                                  height: 35,
                                },
                              ]}
                            />
                          </View>
                        ) : null}
                        <ButtonText
                          style={[
                            a.font_bold,
                            a.text_lg,
                            currencyShortHand === 'XOF' ||
                            currencyShortHand === 'XAF'
                              ? a.mt_sm
                              : null,
                          ]}>
                          {currency}
                        </ButtonText>
                      </View>
                      <View style={[a.flex_row, a.gap_xs, a.align_center]}>
                        <Text style={[a.text_xl, a.font_heavy]}>
                          {showBalance ? accountBalance : '*****'}
                        </Text>
                      </View>
                    </View>
                  </TouchableOpacity>
                )
              },
            )}
          </ScrollView>
        </View>
      ) : (
        <View>
          <Text>
            <Trans>An Error occurred.</Trans>
          </Text>
        </View>
      )}
    </View>
  )
}
