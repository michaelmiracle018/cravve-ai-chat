import {ScrollView, type StyleProp, View, type ViewStyle} from 'react-native'
import {Image} from 'expo-image'
import {msg, Trans} from '@lingui/macro'
import {useLingui} from '@lingui/react'
import {useNavigation} from '@react-navigation/native'
import {CryptoIcon} from '@vnaidin/react-native-cryptocurrency-icons'

import {type NavigationProp} from '#/lib/routes/types'
import {atoms as a, useTheme} from '#/alf'
import {Button, ButtonText} from '#/components/Button'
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
import {formatOriginalAmountWithoutComma} from '#/utils/decimalUtils'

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
  currencyShortHand: string | any
  symbol: string
  walletType: string | any
  fromWalletId: string | any
  toWalletId: string | undefined
  accountReference: string | undefined | null
  roundFlagURL: string
  isCrypto?: boolean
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
  roundFlagURL,
  isCrypto,
}: Props) {
  const t = useTheme()
  const {_} = useLingui()
  const navigation = useNavigation<NavigationProp>()
  const {getUserAccountType} = useAuthStore()
  const {data, refetch} = useGetProfileData()
  const {showBalance, toggleBalance} = useWalletStore()

  // Will use this later, DON'T DELETE
  // const {openModal} = useModalControls()

  // const handleSelectXOFModal = () => {
  //   openModal({name: "open-XOF-modal",
  //      accountType,
  //       currencyName:currency,
  //       amount:currentBalance?.$numberDecimal,
  //       walletId:_id,
  //       paymentChannel:'BANK'
  //   })
  // }
  const realAmount = formatOriginalAmountWithoutComma(
    currentBalance?.$numberDecimal,
  )

  useRefreshOnFocus(refetch)

  return (
    <>
      <View style={[a.px_lg, a.mt_2xl]}>
        <View style={[a.justify_center, a.align_center]}>
          <View style={[a.flex_row, a.align_center, a.gap_lg]}>
            <View
              style={[a.flex_row, a.justify_center, a.align_center, a.gap_sm]}>
              {!isCrypto ? (
                <>
                  {currencyShortHand === 'XOF' ||
                  currencyShortHand === 'XAF' ? (
                    <View
                      style={[
                        a.rounded_full,
                        a.justify_center,
                        a.align_center,
                        {
                          width: 50,
                          height: 50,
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
                  ) : currencyShortHand === 'NGN' ||
                    currencyShortHand === 'GHS' ? (
                    <View style={[a.justify_center, a.align_center]}>
                      <Image
                        accessibilityIgnoresInvertColors
                        source={{uri: roundFlagURL}}
                        style={[
                          a.rounded_sm,
                          {
                            width: 50,
                            height: 50,
                          },
                        ]}
                      />
                    </View>
                  ) : null}
                </>
              ) : (
                <>
                  <CryptoIcon
                    symbol={currencyShortHand.toLowerCase()}
                    originSize={128}
                    size={50}
                  />
                </>
              )}
              <View
                style={[
                  // a.rounded_full,
                  // a.border,
                  a.justify_center,
                  a.align_center,
                  // {width: 60, height: 60},
                  // t.atoms.border_contrast_medium,
                ]}>
                <Text style={[a.text_2xl, a.font_medium]}>{currency}</Text>
              </View>
            </View>
          </View>
          <Button
            label="balance"
            onPress={toggleBalance}
            style={[a.mt_md, a.flex_row, a.gap_xs, a.align_center]}>
            {!showBalance ? (
              <Text style={[a.font_bold, a.text_2xl]}>*****</Text>
            ) : (
              <Text style={[a.font_bold, a.text_lg]}>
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
                      label={_(msg`Add Fund`)}
                      palette={t.palette}
                      testID={_(msg`Add Fund`)}
                      onPress={() => {
                        const isBusinessOrIndividual =
                          accountType === 'BUSINESS' ||
                          accountType === 'INDIVIDUAL'
                        if (!isCrypto) {
                          if (isBusinessOrIndividual && currency === 'XOF') {
                            // handleSelectXOFModal()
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
                              roundFlagURL,
                            })
                            return
                          }

                          if (isBusinessOrIndividual && currency === 'NGN') {
                            const status =
                              data?.userProfile?.usegraphAccountStatus

                            if (accountReference && status === 'ACTIVE') {
                              navigation.navigate(
                                'AddFundNGNInformationScreen',
                                {
                                  walletId: _id,
                                },
                              )
                              return
                            }

                            if (
                              !accountReference ||
                              (accountReference && status === 'FAILED')
                            ) {
                              navigation.navigate('AddFundNGNScreen', {
                                currencyName: currency,
                                amount: realAmount,
                                walletId: _id,
                              })
                              return
                            }

                            if (accountReference && status === 'PENDING') {
                              toast.show(
                                _(
                                  msg`Account creation pending, please wait a little while`,
                                ),
                                {type: 'info'},
                              )
                              return
                            }
                          }
                        } else if (isCrypto) {
                          if (currency === 'USDC' || currency === 'USDT') {
                            navigation.navigate('AddFundCryptoScreen', {
                              currencyName: currency,
                              amount: realAmount,
                              walletId: _id,
                            })
                          }
                        } else {
                          return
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
                        if (!isCrypto) {
                          if (currency === 'XOF') {
                            toast.show(
                              _(
                                msg`XOF not available at the moment, We are working hard to get this up and running.`,
                              ),
                            )
                            return
                          }
                          navigation.navigate('WithdrawalScreen', {
                            currencyName: currency,
                            amount: realAmount,
                            walletId: _id,
                            roundFlagURL,
                            name: _(msg`Send Money`),
                          })
                        } else if (isCrypto) {
                          navigation.navigate('WithdrawalScreenCrypto', {
                            currencyName: currency,
                            amount: realAmount,
                            walletId: _id,
                            name: _(msg`Send Money`),
                          })
                        } else {
                          return
                        }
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
                        amount: realAmount,
                        walletId: _id,
                        fromWalletId,
                        toWalletId,
                        walletType,
                        isCrypto,
                        currencyShortHand,
                        roundFlagURL,
                      })
                    }}
                  />
                </View>
              )}
            </View>
          </ScrollView>
        </View>
        <View style={[a.mt_5xl, a.mb_lg]}>
          <View style={[a.flex_row, a.justify_between, a.align_center]}>
            <Text style={[a.font_bold, a.text_md]}>
              <Trans>Transactions</Trans>
            </Text>
            <View>
              <Button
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
          <Text style={[a.font_bold, a.text_xs, a.text_center]}>{label}</Text>
        </View>
      </Button>
    </View>
  )
}
