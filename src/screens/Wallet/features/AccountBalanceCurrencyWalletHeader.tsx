import {ScrollView, type StyleProp, View, type ViewStyle} from 'react-native'
import {Image} from 'expo-image'
import {msg, Trans} from '@lingui/macro'
import {useLingui} from '@lingui/react'
import {useNavigation} from '@react-navigation/native'

import {type NavigationProp} from '#/lib/routes/types'
import {atoms as a, useTheme} from '#/alf'
import {Button, ButtonText} from '#/components/Button'
import * as Dialog from '#/components/Dialog'
import AccountBalanceXOFDialog from '#/components/dialogs/AccountBalanceXOFDialog'
import {useRefreshOnFocus} from '#/components/hooks/useRefreshOnFocus'
import {PlusLarge_Stroke2_Corner0_Rounded as Plus} from '#/components/icons/Plus'
import * as toast from '#/components/Toast'
import {Text} from '#/components/Typography'
import {AntDesign, Feather} from '#/constants/icons'
import {Assets_Images} from '#/constants/images'
import {useGetProfileData} from '#/query-data/queries'
import {useAuthStore} from '#/stores/authStore'
import {useWalletStore} from '#/stores/walletStore'
import {type NumberDecimal} from '#/types'
import {addCommas} from '#/utils/addCommas'

type ActionButtonProps = {
  icon: React.ReactNode // can be any icon component
  label: string
  onPress: () => void
  style?: StyleProp<ViewStyle>
  testID?: string
  palette: {
    contrast_25: string
    contrast_900: string
  }
}

interface Props {
  showBalance: boolean
  _id: string
  currency: string
  currentBalance: NumberDecimal
  loginUserID: string | undefined
  accountType: string | undefined
  flagEmoji: any
  currencyShortHand: string
  symbol: string
  walletType: string | any
  fromWalletId: string | any
  toWalletId: string | undefined
  accountReference: string | undefined | null
}

export default function AccountBalanceCurrencyWalletHeader({
  walletType,
  fromWalletId,
  toWalletId,
  accountReference,
  _id,
  currencyShortHand,
  currency,
  currentBalance,
  accountType,
}: Props) {
  const t = useTheme()
  const {_} = useLingui()
  const navigation = useNavigation<NavigationProp>()
  const accountBalanceCurrencyDialogControl = Dialog.useDialogControl()
  const {getUserAccountType} = useAuthStore()
  const {data, refetch} = useGetProfileData()
  const {showBalance, toggleBalance} = useWalletStore()

  useRefreshOnFocus(refetch)

  return (
    <>
      <View style={[a.px_lg, a.mt_2xl]}>
        <View style={[a.justify_center, a.align_center]}>
          <View style={[a.flex_row, a.align_center, a.gap_lg]}>
            <View style={[a.flex_row, a.align_center, a.gap_sm]}>
              {currencyShortHand === 'XOF' || currencyShortHand === 'XAF' ? (
                <View
                  style={[
                    a.rounded_sm,
                    a.justify_center,
                    a.align_center,
                    a.mt_md,
                    {
                      width: 44,
                      height: 45,
                      backgroundColor: t.palette.positive_700,
                    },
                  ]}>
                  <Image
                    accessibilityIgnoresInvertColors
                    source={Assets_Images.xof_img}
                    style={{
                      width: 35,
                      height: 35,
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
                        width: 45,
                        height: 45,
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
                        width: 45,
                        height: 45,
                      },
                    ]}
                  />
                </View>
              ) : null}
            </View>
            <View
              style={[
                a.rounded_full,
                a.border,
                a.justify_center,
                a.align_center,
                {width: 60, height: 60},
                t.atoms.border_contrast_medium,
              ]}>
              <Text style={[a.text_2xl, a.font_medium]}>{currency}</Text>
            </View>
          </View>
          <Button label="balance" onPress={toggleBalance}>
            {!showBalance ? (
              <Text style={[a.font_bold, a.text_2xl, a.mt_md]}>*****</Text>
            ) : (
              <Text style={[a.font_bold, a.text_2xl, a.mt_md]}>
                {Number(currentBalance?.$numberDecimal) === 0
                  ? '0.00'
                  : addCommas(Number(currentBalance?.$numberDecimal))}
              </Text>
            )}
          </Button>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            <View
              style={[
                a.flex_row,
                a.justify_center,
                a.align_center,
                a.gap_lg,
                a.mt_4xl,
                a.flex_wrap,
              ]}>
              {walletType === 'MAIN_WALLET' && (
                <>
                  <View>
                    <ActionButton
                      icon={<Plus style={[{color: t.palette.contrast_900}]} />}
                      label={_(msg`Add`)}
                      palette={t.palette}
                      testID={_(msg`Add Fund`)}
                      onPress={() => {
                        const isBusinessOrIndividual =
                          accountType === 'BUSINESS' ||
                          accountType === 'INDIVIDUAL'

                        if (isBusinessOrIndividual && currency === 'XOF') {
                          // accountBalanceCurrencyDialogControl.open()
                          toast.show(
                            _(
                              msg`XOF not available at the moment, We are working hard to get this up and running.`,
                            ),
                          )
                          return
                        }

                        if (isBusinessOrIndividual && currency === 'GHS') {
                          navigation.navigate('AddFundGHSScreen', {
                            currencyName: currency,
                            amount: currentBalance?.$numberDecimal,
                            walletId: _id,
                          })
                          return
                        }

                        if (isBusinessOrIndividual && currency === 'NGN') {
                          const status =
                            data?.userProfile?.usegraphAccountStatus

                          if (accountReference && status === 'ACTIVE') {
                            navigation.navigate('AddFundNGNInformationScreen', {
                              walletId: _id,
                            })
                            return
                          }

                          if (
                            !accountReference ||
                            (accountReference && status === 'FAILED')
                          ) {
                            navigation.navigate('AddFundNGNScreen', {
                              currencyName: currency,
                              amount: currentBalance?.$numberDecimal,
                              walletId: _id,
                            })
                            return
                          }

                          if (status === 'PENDING') {
                            toast.show(
                              _(
                                msg`Account creation pending, please wait a little while`,
                              ),
                              {type: 'info'},
                            )
                            return
                          }
                        }
                      }}
                    />
                  </View>
                  <View>
                    <ActionButton
                      icon={
                        <Feather
                          name="arrow-up-right"
                          size={24}
                          style={[{color: t.palette.contrast_900}]}
                        />
                      }
                      label={_(msg`Send`)}
                      palette={t.palette}
                      testID={_(msg`Send Money`)}
                      onPress={() => {
                        if (currency === 'XOF') {
                          // accountBalanceCurrencyDialogControl.open()
                          toast.show(
                            _(
                              msg`XOF not available at the moment, We are working hard to get this up and running.`,
                            ),
                          )
                          return
                        }
                        navigation.navigate('WithdrawalScreen', {
                          currencyName: currency,
                          amount: currentBalance?.$numberDecimal,
                          walletId: _id,
                          name: _(msg`Send Money`),
                        })
                      }}
                    />
                  </View>
                </>
              )}
              {getUserAccountType?.accountType === 'BUSINESS' && (
                <View>
                  <ActionButton
                    icon={
                      <AntDesign
                        name="swap"
                        size={20}
                        color={t.palette.contrast_900}
                      />
                    }
                    label={_(msg`Move`)}
                    palette={t.palette}
                    testID={_(msg`Move Fund`)}
                    onPress={() => {
                      navigation.navigate('MoveFundScreen', {
                        currencyName: currency,
                        amount: currentBalance?.$numberDecimal,
                        walletId: _id,
                        fromWalletId,
                        toWalletId,
                        walletType,
                      })
                    }}
                  />
                </View>
              )}
            </View>
          </ScrollView>
        </View>
        <View style={[a.mt_xl]}>
          <View style={[a.flex_row, a.justify_between, a.align_center]}>
            <Text style={[a.font_bold, a.text_md]}>
              <Trans>Transactions</Trans>
            </Text>
            <View
              style={[a.flex_row, a.justify_center, a.align_center, a.mt_lg]}>
              <Button
                size="small"
                label={_(msg`View More`)}
                style={[a.rounded_full]}
                onPress={() => {
                  navigation.navigate('TransactionHistoryScreen')
                }}>
                <ButtonText style={[a.text_sm, a.font_bold, a.underline]}>
                  <Trans>See all</Trans>
                </ButtonText>
              </Button>
            </View>
          </View>
        </View>
      </View>
      <AccountBalanceXOFDialog
        dialogControl={accountBalanceCurrencyDialogControl}
        accountType={accountType}
        currencyName={currency}
        amount={currentBalance?.$numberDecimal}
        walletId={_id}
        paymentChannel={'BANK'}
      />
    </>
  )
}

export const ActionButton = ({
  icon,
  label,
  onPress,
  style,
  testID,
  palette,
}: ActionButtonProps) => {
  return (
    <View>
      <Button
        style={[style, a.rounded_md, a.py_sm, {width: 80, height: 70}]}
        testID={testID}
        label={label}
        onPress={onPress}
        color="secondary">
        <View style={[a.flex_col, a.gap_sm, a.align_center]}>
          <View
            style={[
              a.justify_center,
              a.align_center,
              a.rounded_full,
              {
                backgroundColor: palette.contrast_25,
              },
            ]}>
            {icon}
          </View>
          <Text style={[a.font_medium, a.text_sm]}>{label}</Text>
        </View>
      </Button>
    </View>
  )
}
