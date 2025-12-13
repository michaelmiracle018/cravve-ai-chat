import {useRef, useState} from 'react'
import {View} from 'react-native'
import {KeyboardAvoidingView} from 'react-native-keyboard-controller'
import {LayoutAnimationConfig} from 'react-native-reanimated'
import {CameraView} from 'expo-camera'
import {msg, Trans} from '@lingui/macro'
import {useLingui} from '@lingui/react'
import {useNavigation} from '@react-navigation/native'
import {CryptoIcon} from '@vnaidin/react-native-cryptocurrency-icons'
import {Controller, useForm, useWatch} from 'react-hook-form'

import {HITSLOP_10} from '#/lib/constants'
import {useQrCodeScanner} from '#/lib/hooks/useQrCodeScanner'
import {
  type CommonNavigatorParams,
  type NativeStackScreenProps,
  type NavigationProp,
} from '#/lib/routes/types'
import {windowWidth} from '#/platform/detection'
import {atoms as a, useTheme} from '#/alf'
import {BackButtonHeader} from '#/components/BackButtonHeader'
import {Button, ButtonIcon, ButtonText} from '#/components/Button'
import CustomTextInput from '#/components/CustomTextInput'
import DropDownHeader from '#/components/DropDownHeader'
import {type DropdownSelectHandle} from '#/components/dropDownSelect/types/index.types'
import * as TextField from '#/components/forms/TextField'
import {TimesLarge_Stroke2_Corner0_Rounded as CloseIcon} from '#/components/icons/Times'
import {TimesLarge_Stroke2_Corner0_Rounded as X} from '#/components/icons/Times'
import * as Layout from '#/components/Layout'
import Line from '#/components/Line'
import {Loader} from '#/components/Loader'
import {magicModal} from '#/components/magicModal'
import BackAddFundBankMagicModal from '#/components/magicModal/BackAddFundBankMagicModal'
import MarketSelect from '#/components/MarketSelect/DropDownSelector/MarketSelect'
import NoteWrapper from '#/components/NoteWrapper'
import {ScreenTransition} from '#/components/ScreenTransition'
import {Text} from '#/components/Typography'
import UserNote from '#/components/UserNote'
import {AntDesign, MaterialIcons} from '#/constants/icons'
import {addCommas} from '#/utils/addCommas'
import {handleNumberInput} from '#/utils/formatAmount'

export type WithdrawalInputProps = {
  amount: string
  network: any
  address: string
}
export default function WithdrawalScreenCrypto({
  route,
}: NativeStackScreenProps<CommonNavigatorParams, 'WithdrawalScreenCrypto'>) {
  const {currencyName, amount} = route.params
  const t = useTheme()
  const {_} = useLingui()
  const navigation = useNavigation<NavigationProp>()
  const paymentRefModal = useRef<DropdownSelectHandle | null>(null)
  //   const screenWidth = Dimensions.get('window').width
  const {
    // isPermissionGranted,
    // scannedData,
    isScanning,
    handleBarCodeScanned,
    scanAgain,
    // requestCameraPermission,
    startScanning,
  } = useQrCodeScanner()

  const [switchPage, setSwitchPage] = useState(false)
  const cryptoCoin = [
    {
      label: 'ERC20',
      value: 'ERC20',
      isFlag: true,
      id: 'eth',
      isCrypto: true,
      name: 'Ethereum',
      flagImg: 'eth',
    },
    {
      label: 'TRC20',
      value: 'TRC20',
      isFlag: true,
      id: 'trx',
      isCrypto: true,
      name: 'Tron',
      flagImg: 'trx',
    },
  ]

  const {
    control,
    // setError,
    handleSubmit,
    // resetField,
    // reset,
    formState: {errors},
  } = useForm<WithdrawalInputProps>({
    defaultValues: {
      amount: '',
      network: '',
      address: '',
    },
  })

  const watchAmount = useWatch({
    control,
    name: 'amount',
  })

  const showClear = watchAmount && watchAmount.length > 0

  const onSubmit = async (value: any) => {
    console.log(value, 'KKKKKKK')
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
          title={_(msg`Send Money`)}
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
                  <View>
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
                          style={[
                            a.flex_row,
                            a.align_center,
                            a.justify_between,
                          ]}>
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
                                    handleNumberInput(
                                      String(value),
                                      text.trim(),
                                    ),
                                  )
                                }
                                return (
                                  <>
                                    <CustomTextInput
                                      testID="amount"
                                      style={[
                                        a.text_5xl,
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
                                  //   resetField('amount')
                                  scanAgain()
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
                          style={[
                            a.flex_row,
                            a.align_center,
                            a.justify_between,
                          ]}>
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
                    <View style={[a.mt_4xl]}>
                      <View style={[a.flex_row, a.align_center, a.gap_xs]}>
                        <View style={[a.flex_1]}>
                          <TextField.LabelText nativeID="add fund">
                            <Trans>Address</Trans>
                          </TextField.LabelText>
                          <View
                            style={[
                              a.rounded_sm,
                              {backgroundColor: t.palette.contrast_25},
                            ]}>
                            <View style={[a.flex_1]}>
                              <TextField.Root>
                                <Controller
                                  control={control}
                                  name="address"
                                  rules={{
                                    required: 'This field is required.',
                                  }}
                                  render={({
                                    field: {onChange, onBlur, value},
                                  }) => (
                                    <>
                                      <TextField.Input
                                        testID="address"
                                        style={[a.text_lg, a.px_0, a.mx_0]}
                                        placeholder={_(msg`Address`)}
                                        label={_(msg`Address`)}
                                        autoCapitalize="none"
                                        autoComplete="cc-number"
                                        keyboardType="numeric"
                                        returnKeyType="default"
                                        onBlur={onBlur}
                                        onChangeText={text => {
                                          onChange(text.trim())
                                        }}
                                        value={value}
                                      />
                                    </>
                                  )}
                                />
                              </TextField.Root>
                            </View>
                          </View>
                        </View>
                        <Button
                          style={[{height: 46}, a.mt_2xl]}
                          label="Login"
                          color="secondary"
                          size="small"
                          disabled={false}
                          onPress={() => {
                            startScanning()
                          }}>
                          <AntDesign
                            name="scan"
                            size={20}
                            style={[t.atoms.text_contrast_high]}
                          />
                        </Button>
                        {isScanning && (
                          <CameraView
                            //   style={styles.cameraView}
                            barcodeScannerSettings={{barcodeTypes: ['qr']}}
                            onBarcodeScanned={handleBarCodeScanned}
                          />
                        )}
                      </View>
                      {errors?.address?.ref?.name === 'address' && (
                        <Text
                          style={[
                            a.text_sm,
                            a.mt_xs,
                            {color: t.palette.negative_500},
                          ]}>
                          {errors?.address?.message}
                        </Text>
                      )}
                    </View>
                  </View>

                  {currencyName === 'USDT' && (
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
                                height: 48,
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
                  )}
                </View>

                <View style={[a.mt_5xl]}>
                  <Button
                    style={[a.mt_2xl, {backgroundColor: t.palette.primary_600}]}
                    label="Login"
                    color="primary"
                    size="large"
                    disabled={false}
                    onPress={handleSubmit(onSubmit)}>
                    <ButtonText>
                      <Trans>Submit</Trans>
                    </ButtonText>
                    {false && <ButtonIcon icon={Loader} />}
                  </Button>
                </View>

                {/* <View>
                  <NoteWrapper
                    textStyle={[{width: 50}]}
                    wrapperStyle={[a.mt_2xl]}>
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
                  </NoteWrapper>
                </View> */}
              </ScreenTransition>
            )}
          </LayoutAnimationConfig>
        </KeyboardAvoidingView>
      </Layout.Content>
    </Layout.Screen>
  )
}
