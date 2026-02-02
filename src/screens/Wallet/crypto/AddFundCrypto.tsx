import {useState} from 'react'
import {Dimensions, View} from 'react-native'
import {KeyboardAvoidingView} from 'react-native-keyboard-controller'
import {LayoutAnimationConfig} from 'react-native-reanimated'
import {msg, Trans} from '@lingui/macro'
import {useLingui} from '@lingui/react'
import {useNavigation} from '@react-navigation/native'
import {useMutation} from '@tanstack/react-query'
import CountDown from 'new-react-native-countdown-component'
import {Controller, useForm, useWatch} from 'react-hook-form'

import {HITSLOP_10} from '#/lib/constants'
import {
  type CommonNavigatorParams,
  type NativeStackScreenProps,
  type NavigationProp,
} from '#/lib/routes/types'
import {windowWidth} from '#/platform/detection'
import {atoms as a, useTheme} from '#/alf'
import {BackButtonHeader} from '#/components/BackButtonHeader'
import {Button, ButtonIcon, ButtonText} from '#/components/Button'
import {CryptoIcon} from '#/components/CryptoIcons'
import CustomTextInput from '#/components/CustomTextInput'
import * as TextField from '#/components/forms/TextField'
import useCopyToClipboard from '#/components/hooks/useCopyToClipboard'
import {TimesLarge_Stroke2_Corner0_Rounded as CloseIcon} from '#/components/icons/Times'
import {TimesLarge_Stroke2_Corner0_Rounded as X} from '#/components/icons/Times'
import * as Layout from '#/components/Layout'
import Line from '#/components/Line'
import {Loader} from '#/components/Loader'
import {magicModal} from '#/components/magicModal'
import BackAddFundBankMagicModal from '#/components/magicModal/BackAddFundBankMagicModal'
import NoteWrapper from '#/components/NoteWrapper'
import QRCodeGenerator from '#/components/QRCodeGenerator'
import {ScreenTransition} from '#/components/ScreenTransition'
import {Text} from '#/components/Typography'
import UserNote from '#/components/UserNote'
import {FontAwesome6} from '#/constants/icons'
import {serviceCreditCryptoWallet} from '#/services/accounts.balance.services'
import {addCommas} from '#/utils/addCommas'
import {formatOriginalAmountBeforeSubmit} from '#/utils/decimalUtils'
import {handleNumberInput} from '#/utils/formatAmount'
import {getSecondsUntil} from '#/utils/getSecondsUntil'
import TransactionHistoryTextInfo from '../features/TransactionHistoryTextInfo'

export type AddFundCryptoNewProps = {
  amount: string
  network: any
}

export default function AddFundCrypto({
  route,
}: NativeStackScreenProps<CommonNavigatorParams, 'AddFundCryptoScreen'>) {
  const {currencyName, walletId, amount} = route.params
  const t = useTheme()
  const {_} = useLingui()
  const navigation = useNavigation<NavigationProp>()
  const screenWidth = Dimensions.get('window').width
  const {copyToClipboard} = useCopyToClipboard()
  const [switchPage, setSwitchPage] = useState(false)

  // Calculate 70% of the screen width
  const targetWidth = screenWidth * 0.7

  // const cryptoCoin = [
  //   {
  //     label: 'TRC20',
  //     value: 'TRC20',
  //     isFlag: true,
  //     id: 'eth',
  //     isCrypto: true,
  //     name: 'Ethereum',
  //     flagImg: 'eth',
  //   },
  //   {
  //     label: 'TRC20',
  //     value: 'TRC20',
  //     isFlag: true,
  //     id: 'trx',
  //     isCrypto: true,
  //     name: 'Tron',
  //     flagImg: 'trx',
  //   },
  // ]

  const {
    control,
    setError,
    handleSubmit,
    resetField,
    reset,
    formState: {errors},
  } = useForm<AddFundCryptoNewProps>({
    defaultValues: {
      amount: '',
      network: '',
    },
  })

  const watchAmount = useWatch({
    control,
    name: 'amount',
  })

  const showClear = watchAmount && watchAmount.length > 0

  // * SUBMIT FORM VALUES
  const {
    mutate: mutateCreditWalletCrypto,
    isPending: isSubmittingValues,
    data: responseData,
  } = useMutation({
    mutationFn: (value: any) => serviceCreditCryptoWallet(value),
    onSuccess: () => {
      reset()
      setSwitchPage(true)
    },
    onError: () => {},
  })

  const onSubmit = async (value: AddFundCryptoNewProps) => {
    const validAmount = formatOriginalAmountBeforeSubmit(value.amount)

    if (!Number(validAmount) || Number(validAmount) === 0) {
      setError('amount', {
        type: 'manual',
        message: _(msg`Please enter an amount`),
      })
      return
    }
    if (Number(validAmount) < 20) {
      const textMsg = _(msg`Minimum deposit is 20 `)
      setError('amount', {
        type: 'manual',
        message: _(msg`${textMsg} ${currencyName}`),
      })
      return
    }

    const data = {
      walletId,
      amount: validAmount,
      walletAddressNetwork: 'BEP20',
    }
    mutateCreditWalletCrypto(data)
  }

  const showBackAddFundBankMagicModal = async () => {
    magicModal.show(() => <BackAddFundBankMagicModal />, {
      onBackButtonPress: () => {},
      onBackdropPress: () => {},
      swipeDirection: undefined,
      style: {
        padding: 8,
      },
    })
  }
  const cancelPage = () => {
    if (switchPage) {
      showBackAddFundBankMagicModal()
    } else {
      navigation.goBack()
    }
  }
  const onPressBack = () => {
    if (switchPage) {
      setSwitchPage(false)
    } else {
      navigation.goBack()
    }
  }

  return (
    <Layout.Screen testID="HomeScreen" style={[t.atoms.bg]}>
      <View style={[a.flex_row, a.justify_between, a.align_center]}>
        <BackButtonHeader
          title={_(msg`Add Funds`)}
          style={[a.px_md]}
          onPressBack={onPressBack}
        />
        <View style={[a.pr_lg]}>
          {switchPage && (
            <Button
              label="biometrics"
              color="negative_subtle"
              style={[a.rounded_full, {width: 40, height: 40}]}
              onPress={cancelPage}>
              <ButtonIcon icon={CloseIcon} size="md" />
            </Button>
          )}
        </View>
      </View>

      <Layout.Content keyboardShouldPersistTaps="handled">
        <KeyboardAvoidingView
          testID="signIn"
          behavior="padding"
          style={[a.flex_1, a.px_lg]}>
          <LayoutAnimationConfig skipEntering skipExiting>
            {!switchPage && (
              <ScreenTransition>
                <View style={[a.mt_5xl]}>
                  <View
                    style={[
                      a.flex_1,
                      a.rounded_sm,
                      a.justify_center,
                      a.py_md,
                      {backgroundColor: t.palette.contrast_25},
                    ]}>
                    <View style={[a.px_sm]}>
                      <View
                        style={[
                          a.align_center,
                          a.flex_row,
                          a.justify_center,
                          a.gap_sm,
                        ]}>
                        <CryptoIcon
                          symbol={currencyName.toLowerCase()}
                          originSize={128}
                          size={38}
                        />
                        <Text
                          style={[
                            a.text_xl,
                            a.font_bold,
                            a.text_center,
                            t.atoms.text_contrast_high,
                          ]}>
                          {currencyName}
                        </Text>
                      </View>

                      <TextField.LabelText nativeID="secondAmountRange">
                        <Trans>Amount</Trans>
                      </TextField.LabelText>
                      <View
                        style={[a.flex_row, a.align_center, a.justify_between]}>
                        <View>
                          <Controller
                            control={control}
                            name="amount"
                            rules={{
                              required: 'Amount is required',
                            }}
                            render={({field: {onChange, onBlur, value}}) => {
                              const handleCustomChange = (text: string) => {
                                onChange(
                                  handleNumberInput(String(value), text.trim()),
                                )
                              }
                              return (
                                <>
                                  <CustomTextInput
                                    testID="amount"
                                    style={[
                                      a.text_5xl,
                                      // isIOS && {height: 100},
                                      {
                                        color: t.palette.contrast_975,
                                        width: windowWidth * 0.8,
                                      },
                                    ]}
                                    placeholder={'0'}
                                    placeholderTextColor={
                                      t.palette.contrast_500
                                    }
                                    autoCapitalize="none"
                                    autoComplete="off"
                                    keyboardType="decimal-pad"
                                    returnKeyType="default"
                                    onBlur={onBlur}
                                    onChangeText={text =>
                                      handleCustomChange(text)
                                    }
                                    value={value}
                                  />
                                </>
                              )
                            }}
                          />
                        </View>

                        {showClear && (
                          <View style={[a.mt_md]}>
                            <Button
                              testID="searchTextInputClearBtn"
                              onPress={() => {
                                resetField('amount')
                              }}
                              label={_(msg`Clear search query`)}
                              hitSlop={HITSLOP_10}
                              size="tiny"
                              shape="round"
                              color="primary_subtle">
                              <ButtonIcon icon={X} size="xs" />
                            </Button>
                          </View>
                        )}
                      </View>
                      <Line />
                      <View
                        style={[a.flex_row, a.align_center, a.justify_between]}>
                        <View
                          style={[
                            a.flex_row,
                            a.align_center,
                            a.gap_2xs,
                            a.mt_xs,
                          ]}>
                          <Text>
                            <Trans>Bal:</Trans>
                          </Text>
                          <Text>
                            {Number(amount) === 0
                              ? '0.00'
                              : addCommas(Number(amount))}
                          </Text>
                        </View>
                      </View>
                      {errors?.amount?.ref?.name === 'amount' && (
                        <Text
                          style={[
                            a.text_sm,
                            a.mt_xs,
                            a.text_left,
                            {color: t.palette.negative_500},
                          ]}>
                          {errors?.amount?.message}
                        </Text>
                      )}
                    </View>
                  </View>
                  {/* {currencyName === 'USDT' && (
                    <View style={[a.mt_4xl]}>
                      <View>
                        <Controller
                          control={control}
                          rules={{
                            required: _(msg`This field is required.`),
                            maxLength: 12,
                          }}
                          render={({field: {onChange, value}}: any) => (
                            <MarketSelect
                              selectedValue={value}
                              onValueChange={(value: string) => {
                                onChange(value)
                              }}
                              listEmptyComponent={
                                <View
                                  style={[a.justify_center, a.align_center]}>
                                  <View style={[a.mt_2xl]}>
                                    {false ? (
                                      <Loader
                                        size="xl"
                                        style={[{color: t.palette.primary_600}]}
                                      />
                                    ) : (
                                      <View>
                                        <Text style={[a.text_md, a.mb_md]}>
                                          <Trans>No options available</Trans>
                                        </Text>
                                      </View>
                                    )}
                                  </View>
                                </View>
                              }
                              placeholder={_(msg`Select an option`)}
                              canUnSelect={true}
                              label={_(msg`Select Network`)}
                              options={cryptoCoin}
                              labelStyle={[
                                a.text_sm,
                                a.font_bold,
                                t.atoms.text_contrast_medium,
                                {
                                  paddingBottom: 7,
                                },
                              ]}
                              dropdownIconStyle={{
                                top: 10,
                                right: 8,
                                backgroundColor: t.palette.contrast_25,
                                padding: 2,
                                borderRadius: 5,
                              }}
                              primaryColor={t.palette.positive_300}
                              // isSearchable={[]?.length > 10}
                              placeholderStyle={[
                                {
                                  color: t.palette.contrast_500,
                                },
                                a.text_lg,
                              ]}
                              dropdownStyle={{
                                minWidth: 100,
                                paddingLeft: 10,
                              }}
                              dropdownIcon={
                                <MaterialIcons
                                  name="arrow-drop-down"
                                  size={24}
                                  style={[t.atoms.text_contrast_high]}
                                />
                              }
                              ref={paymentRefModal}
                              modalOptionsContainerStyle={{maxHeight: '100%'}}
                              listHeaderComponent={
                                <DropDownHeader>
                                  <View
                                    style={[
                                      a.flex_row,
                                      a.justify_end,
                                      a.align_center,
                                    ]}>
                                    <Button
                                      label={_(msg`Close`)}
                                      onPress={() =>
                                        paymentRefModal.current?.close()
                                      }
                                      size="small"
                                      color="secondary"
                                      shape="round">
                                      <ButtonIcon icon={CloseIcon} />
                                    </Button>
                                  </View>
                                  <NoteWrapper
                                    containerStyle={[{borderWidth: 0}]}>
                                    <UserNote containerStyle={a.mt_xs}>
                                      <Text>
                                        <Trans>
                                          Note that only supported networks
                                          should be used for deposits. Using an
                                          unsupported network may result in loss
                                          of funds.
                                        </Trans>
                                      </Text>
                                    </UserNote>
                                  </NoteWrapper>
                                </DropDownHeader>
                              }
                            />
                          )}
                          name="network"
                        />
                        {errors?.network?.ref?.name === 'network' && (
                          <Text
                            style={[
                              a.text_sm,
                              a.mt_xs,
                              {color: t.palette.negative_500},
                            ]}>
                            {errors?.network?.message}
                          </Text>
                        )}
                      </View>
                    </View>
                  )} */}
                </View>
                <View style={[a.mt_5xl]}>
                  <Button
                    style={[a.mt_2xl, {backgroundColor: t.palette.primary_600}]}
                    label="Login"
                    color="primary"
                    size="large"
                    disabled={isSubmittingValues}
                    onPress={handleSubmit(onSubmit)}>
                    <ButtonText>
                      <Trans>Submit</Trans>
                    </ButtonText>
                    {isSubmittingValues && <ButtonIcon icon={Loader} />}
                  </Button>
                </View>

                <View>
                  <NoteWrapper
                    textStyle={[{width: 50}]}
                    wrapperStyle={[a.mt_4xl]}>
                    <UserNote containerStyle={a.mt_xs}>
                      <Text>
                        <Trans>The network used is </Trans>
                      </Text>
                      <Text
                        style={[{color: t.palette.primary_500}, a.font_heavy]}>
                        {' '}
                        {'BEP20'}
                      </Text>
                    </UserNote>
                    <UserNote containerStyle={a.mt_xs}>
                      <Text>
                        <Trans>Minimum deposit is</Trans>
                      </Text>
                      <Text
                        style={[{color: t.palette.primary_500}, a.font_heavy]}>
                        {' '}
                        {`20 ${currencyName}`}
                      </Text>
                    </UserNote>
                    <UserNote containerStyle={a.mt_xs}>
                      <Text>
                        <Trans>
                          If you deposit via another network your assets may be
                          lost.
                        </Trans>
                      </Text>
                    </UserNote>
                  </NoteWrapper>
                </View>
              </ScreenTransition>
            )}

            {switchPage && (
              <ScreenTransition>
                <View
                  style={[
                    a.align_center,
                    a.flex_row,
                    a.justify_center,
                    a.gap_sm,
                  ]}>
                  <CryptoIcon
                    symbol={currencyName.toLowerCase()}
                    originSize={128}
                    size={38}
                  />
                  <Text
                    style={[
                      a.text_xl,
                      a.font_bold,
                      a.text_center,
                      t.atoms.text_contrast_high,
                    ]}>
                    {currencyName}
                  </Text>
                </View>
                <View style={[a.align_center, a.justify_center, a.mt_2xl]}>
                  <View
                    style={[
                      {backgroundColor: t.palette.white, width: 190},
                      a.rounded_sm,
                    ]}>
                    <QRCodeGenerator
                      value={responseData?.collection?.paymentAddress}
                      size={170}
                    />
                  </View>
                </View>
                <View style={[a.mt_2xl]}>
                  <Text
                    nativeID="wallet"
                    style={[a.font_normal, a.mb_sm, a.text_md]}>
                    <Trans>Wallet Address</Trans>
                  </Text>

                  <View style={[a.flex_row, a.justify_between, a.align_center]}>
                    <Text
                      style={[a.text_xl, a.font_medium, {width: targetWidth}]}>
                      {responseData?.collection?.paymentAddress}
                    </Text>
                    <Button
                      label="copy"
                      size="small"
                      color="secondary"
                      onPress={() =>
                        copyToClipboard(
                          responseData?.collection?.paymentAddress,
                          'Wallet address copied',
                        )
                      }>
                      <FontAwesome6
                        name="copy"
                        size={24}
                        style={[{color: t.palette.contrast_300}]}
                      />
                    </Button>
                  </View>

                  <View style={[a.mt_xl]}>
                    <Text
                      nativeID="secondAmountRange"
                      style={[a.font_normal, a.mb_sm, a.text_md]}>
                      <Trans>Network</Trans>
                    </Text>

                    <View style={[a.flex_row, a.align_center, a.gap_sm]}>
                      <CryptoIcon symbol={'bnb'} originSize={128} size={28} />
                      <Text style={[a.text_xl, a.font_medium]}>
                        {'bsc'.toUpperCase()} (BEP20)
                      </Text>
                    </View>
                  </View>
                  <View>
                    <TransactionHistoryTextInfo
                      title={_(msg`Amount you'll pay`)}
                      text={addCommas(
                        Number(responseData?.collection?.payAmount),
                      )}
                      canCopyText={false}
                      currency={currencyName}
                      withCurrency={true}
                    />

                    <TransactionHistoryTextInfo
                      title={_(msg`Amount you'll receive`)}
                      text={addCommas(
                        Number(responseData?.collection?.amountToRecieve),
                      )}
                      canCopyText={false}
                      currency={currencyName}
                      withCurrency={true}
                    />
                  </View>
                </View>
                <View
                  style={[
                    a.mt_lg,
                    a.flex_row,
                    a.justify_between,
                    a.align_center,
                  ]}>
                  <Text
                    nativeID="time"
                    style={[a.font_normal, a.mb_sm, a.text_md]}>
                    <Trans>Expires In</Trans>
                  </Text>
                  <CountDown
                    id="crypto_timer"
                    until={getSecondsUntil(
                      responseData?.collection?.validUntil,
                    )}
                    size={13}
                    onFinish={() => {
                      setSwitchPage(false)
                    }}
                    digitStyle={{
                      backgroundColor: t.palette.primary_50,
                      borderColor: t.palette.contrast_50,
                    }}
                    digitTxtStyle={[
                      a.text_sm,
                      {
                        color: t.palette.primary_600,
                      },
                    ]}
                    separatorStyle={[
                      a.text_lg,
                      a.font_bold,
                      a.text_center,
                      a.mb_lg,
                      {
                        color: t.palette.primary_300,
                      },
                    ]}
                    timeToShow={['D', 'H', 'M', 'S']}
                    timeLabels={{d: 'D', h: 'H', m: 'M', s: 'S'}}
                    showSeparator
                    timeLabelStyle={{
                      fontSize: 13,
                      color: t.palette.contrast_900,
                    }}
                  />
                </View>

                <NoteWrapper
                  title="Important"
                  textStyle={[{width: 100}]}
                  wrapperStyle={[a.mt_4xl]}>
                  <UserNote containerStyle={a.mt_xs}>
                    <Text>
                      <Trans>Ensure to send only</Trans>
                    </Text>
                    <Text
                      style={[{color: t.palette.primary_500}, a.font_heavy]}>
                      {' '}
                      <Trans>{currencyName}</Trans>
                    </Text>
                    <Text>
                      {' '}
                      <Trans>via the deposit address provided.</Trans>
                    </Text>
                  </UserNote>
                  <UserNote containerStyle={a.mt_xs}>
                    <Text>
                      <Trans>Sending anything other than</Trans>
                    </Text>
                    <Text
                      style={[{color: t.palette.primary_500}, a.font_heavy]}>
                      {' '}
                      {currencyName}
                    </Text>
                    <Text>
                      {' '}
                      <Trans>may result in the loss of your deposit.</Trans>
                    </Text>
                  </UserNote>
                </NoteWrapper>
              </ScreenTransition>
            )}
          </LayoutAnimationConfig>
        </KeyboardAvoidingView>
      </Layout.Content>
    </Layout.Screen>
  )
}
