import {useMemo, useState} from 'react'
import {RefreshControl, View} from 'react-native'
import {msg, Trans} from '@lingui/macro'
import {useLingui} from '@lingui/react'
import {useNavigation} from '@react-navigation/native'
import {type NativeStackScreenProps} from '@react-navigation/native-stack'
import {useQuery} from '@tanstack/react-query'
import {roundToDown, roundToUp} from 'round-to'

import {HITSLOP_30} from '#/lib/constants'
import {
  type CommonNavigatorParams,
  type RootStackParamList,
} from '#/lib/routes/types'
import {atoms as a, useTheme} from '#/alf'
import {Button, ButtonIcon} from '#/components/Button'
import {
  OrderMessageApprovedSign,
  OrderMessageErrorSign,
  OrderMessagePendingSign,
  OrderMessageProcessingSign,
  OrderMessageSuccessSign,
} from '#/components/CustomSign/orderMessageSign'
// import * as Dialog from '#/components/Dialog'
// import ApprovedCustomerOrderModal from '#/components/dialogs/Orders/ApprovedCustomerOrderModal'
// import CustomerConfirmOrderPaymentModeModal from '#/components/dialogs/Orders/CustomerConfirmOrderPaymentModeModal'
// import SingleOrderHistoryCancelOrderModal from '#/components/dialogs/Orders/SingleOrderHistoryCancelOrderModal'
// import TimerModal from '#/components/dialogs/Orders/TimerModal'
import FormattedDate from '#/components/FormattedDate'
import {useRefreshOnFocus} from '#/components/hooks/useRefreshOnFocus'
import {ArrowLeft_Stroke2_Corner0_Rounded} from '#/components/icons/Arrow'
import * as Layout from '#/components/Layout'
import {Loader} from '#/components/Loader'
// import Timer from '#/components/Timer/Timer'
import {Text} from '#/components/Typography'
import UserNote from '#/components/UserNote'
import Colors from '#/constants/Colors'
import {FontAwesome5} from '#/constants/icons'
import {FETCH_SINGLE_ORDER} from '#/query-data/querykeys'
import {getSingleOrder} from '#/services/order.services'
import {useAuthStore} from '#/stores/authStore'
import {addCommas} from '#/utils/addCommas'
import OrderTextInfo from './features/OrderTextInfo'
// import SingleOrderButtonCustomer from './features/SingleOrderButtonCustomer'
// import SingleOrderButtonMerchant from './features/SingleOrderButtonMerchant'

export default function SingleTransaction({
  route,
}: NativeStackScreenProps<CommonNavigatorParams, 'SingleOrdersScreen'>) {
  const {_id, routeFrom} = route.params
  const {getUserAccountType} = useAuthStore()
  const loginUserID = getUserAccountType?.userID

  const t = useTheme()
  const {_} = useLingui()
  // const [userType, setUserType] = useState('INDIVIDUAL')

  const [isApprovedOrder] = useState('')

  // const customerConfirmOrderPaymentModeModalControl = Dialog.useDialogControl()
  // const approvedCustomerOrderModalControl = Dialog.useDialogControl()
  // const singleOrderHistoryCancelOrderModalControl = Dialog.useDialogControl()
  // const timerModalControl = Dialog.useDialogControl()

  const navigation = useNavigation<RootStackParamList>()

  // const openApprovedTimerModal = () => {
  //   setUserType('INDIVIDUAL')
  //   timerModalControl.open()
  // }

  // const openUserPayTimerModal = () => {
  //   setUserType('INDIVIDUAL')
  //   timerModalControl.open()
  // }

  // ? FUNCTION TO FETCH SINGLE ORDER
  const {
    isLoading: isLoadingSingleOrder,
    data: singleOrderData,
    isRefetching,
    refetch: refetchSingleOrder,
  } = useQuery({
    queryKey: [FETCH_SINGLE_ORDER, _id],
    queryFn: () => getSingleOrder({orderId: _id}),
    enabled: !!_id,
  })

  const approvedOrder = useMemo(() => {
    return isApprovedOrder
  }, [isApprovedOrder])

  // ? CALCULATION FOR SERVICE CHARGE
  const serviceChargeCustomer =
    Number(singleOrderData?.amountToBePaidByCustomer?.$numberDecimal) -
    Number(singleOrderData?.customerAmountToTransact?.$numberDecimal)
  const serviceChargeTrader =
    Number(singleOrderData?.amountToBePaidByTrader?.$numberDecimal) -
    Number(singleOrderData?.traderAmountToTransact?.$numberDecimal)

  const statusConfig: Record<string, {color: string; label: string}> = {
    PENDING: {color: Colors.warning, label: _(msg`PENDING`)},
    FAILED: {color: Colors.danger, label: _(msg`FAILED`)},
    APPROVED: {color: Colors.primary, label: _(msg`APPROVED`)},
    SUCCESS: {color: Colors.light_green, label: _(msg`SUCCESS`)},
    PROCESSING: {color: Colors.pink_clr, label: _(msg`PROCESSING`)},
    CANCELLED: {color: Colors.danger, label: _(msg`This order was cancelled`)},
  }
  const currentStatus = singleOrderData?.status ?? _(msg`PENDING`)
  const {color, label} = statusConfig[currentStatus] ?? statusConfig.PENDING
  // ? REFRESH TO GET UPDATED BALANCES
  async function onRefresh() {
    await refetchSingleOrder()
  }

  //  BUTTONS
  // const showSingleOrderHistoryCancelOrderMagicModal = async () => {
  //   singleOrderHistoryCancelOrderModalControl.open()
  // }

  // const showSingleOrderHistoryMerchantReleaseFundMagicModal = async () => {
  //   navigation.navigate('SingleOrderHistoryMerchantReleaseFundScreen', {
  //     singleOrderData,
  //     refetchSingleOrder,
  //     id: _id,
  //   })
  // }
  // // ? HANDLE CHOOSE PAYMENT SOURCE
  // function handleChooseOrderpaymentSourceCustomer() {
  //   customerConfirmOrderPaymentModeModalControl.open()
  // }

  // // ? HANDLE APPROVE ORDER FOR MERCHANT
  // async function approveCustomerOrder() {
  //   approvedCustomerOrderModalControl.open()
  // }

  const handleNavigationback = () => {
    if (routeFrom === 'DeepLink') {
      navigation.navigate('HomeScreen')
    } else {
      navigation.goBack()
    }
  }

  // Optional refresh control
  const refreshControl =
    isRefetching !== undefined || onRefresh ? (
      <RefreshControl
        key={t.atoms.text.color}
        refreshing={isRefetching ?? false}
        onRefresh={onRefresh}
        tintColor={t.atoms.text.color}
        titleColor={t.atoms.text.color}
        progressViewOffset={10}
      />
    ) : undefined

  useRefreshOnFocus(refetchSingleOrder)
  return (
    <>
      <Layout.Screen testID="HomeScreen" style={[t.atoms.bg]}>
        <Layout.Header.Outer>
          <View
            style={[a.flex_row, a.justify_between, a.align_center, a.pb_lg]}>
            <View style={[a.flex_row, a.align_center, a.gap_sm]}>
              <View style={[a.flex_row, a.align_center, a.gap_sm]}>
                <Button
                  label={_(msg`Go back`)}
                  size="small"
                  variant="ghost"
                  color="secondary"
                  shape="square"
                  onPress={handleNavigationback}
                  hitSlop={HITSLOP_30}
                  style={[
                    {marginLeft: -Layout.BUTTON_VISUAL_ALIGNMENT_OFFSET},
                    a.bg_transparent,
                  ]}>
                  <ButtonIcon
                    icon={ArrowLeft_Stroke2_Corner0_Rounded}
                    size="lg"
                  />
                </Button>

                <Text style={[a.text_md, a.font_heavy, a.leading_tight]}>
                  <Trans>Order Details</Trans>
                </Text>
              </View>
            </View>
          </View>
          <Layout.Header.Slot />
        </Layout.Header.Outer>
        <Layout.Content
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
          refreshControl={refreshControl}>
          {isLoadingSingleOrder ? (
            <View
              style={[a.flex_1, a.justify_center, a.align_center, a.mt_5xl]}>
              <Loader size="2xl" style={[{color: t.palette.primary_600}]} />
            </View>
          ) : (
            <>
              {singleOrderData && (
                <View style={[a.px_lg, a.mt_3xl]}>
                  <View
                    style={[
                      a.flex_row,
                      a.justify_center,
                      a.align_center,
                      a.gap_sm,
                    ]}>
                    <View>
                      {singleOrderData?.status === 'PENDING' ? (
                        <OrderMessagePendingSign />
                      ) : singleOrderData?.status === 'FAILED' ? (
                        <OrderMessageErrorSign />
                      ) : singleOrderData?.status === 'SUCCESS' ? (
                        <OrderMessageSuccessSign />
                      ) : singleOrderData?.status === 'APPROVED' ? (
                        <OrderMessageApprovedSign />
                      ) : singleOrderData?.status === 'PROCESSING' ? (
                        <OrderMessageProcessingSign />
                      ) : (
                        singleOrderData?.status === 'CANCELLED' && (
                          <OrderMessageErrorSign />
                        )
                      )}
                    </View>
                    <View>
                      <View>
                        {approvedOrder === 'APPROVED' ? (
                          <Text
                            style={[
                              {color: t.palette.primary_500},
                              a.font_medium,
                              a.text_md,
                            ]}>
                            <Trans>APPROVED</Trans>
                          </Text>
                        ) : approvedOrder === 'CANCELLED' ? (
                          <Text
                            style={[
                              {color: t.palette.negative_500},
                              a.font_medium,
                              a.text_md,
                            ]}>
                            <Trans>This order is cancelled</Trans>
                          </Text>
                        ) : (
                          <Text style={[{color}, a.font_medium, a.text_md]}>
                            {label}
                          </Text>
                        )}
                      </View>
                    </View>
                  </View>

                  <View style={[a.mt_md]}>
                    {singleOrderData?.user?._id === loginUserID ? (
                      <Text
                        style={[
                          a.text_center,
                          a.font_bold,
                          a.text_xl,
                          a.italic,
                        ]}>
                        {singleOrderData?.customerCurrency}{' '}
                        {addCommas(
                          roundToUp(
                            Number(
                              singleOrderData?.amountToBePaidByCustomer
                                ?.$numberDecimal,
                            ),
                            2,
                          ),
                        )}
                      </Text>
                    ) : (
                      <Text
                        style={[
                          a.text_center,
                          a.font_bold,
                          a.text_xl,
                          a.italic,
                        ]}>
                        {singleOrderData?.traderCurrency}{' '}
                        {addCommas(
                          roundToUp(
                            Number(
                              singleOrderData?.amountToBePaidByTrader
                                ?.$numberDecimal,
                            ),
                            2,
                          ),
                        )}
                      </Text>
                    )}
                  </View>
                  <View>
                    {singleOrderData?.user?._id === loginUserID && (
                      <>
                        {singleOrderData?.status === 'PENDING' && (
                          <Text
                            style={[
                              a.font_normal,
                              a.text_sm,
                              a.text_center,
                              a.my_md,
                            ]}>
                            <Trans>
                              This order will soon be approved by the merchant
                            </Trans>
                          </Text>
                        )}
                      </>
                    )}
                  </View>

                  <View>
                    <View
                      style={[a.flex_row, a.justify_between, a.align_center]}>
                      <View
                        style={[
                          a.flex_row,
                          a.justify_start,
                          a.align_center,
                          a.gap_sm,
                        ]}>
                        <Text style={[a.text_md, a.font_bold]}>
                          {
                            singleOrderData?.currencyPair?.currencyPair
                              ?.tradingCurrency
                          }
                        </Text>
                        <FontAwesome5
                          name="exchange-alt"
                          size={18}
                          style={[{color: t.palette.contrast_900}]}
                        />
                        <Text style={[a.text_md, a.font_bold]}>
                          {
                            singleOrderData?.currencyPair?.currencyPair
                              ?.targetCurrency
                          }
                        </Text>
                      </View>
                      <View>
                        {/* {singleOrderData?.status === 'PENDING' && (
                          <View style={[a.justify_end, a.align_end]}>
                            <Timer
                              timeStamp={singleOrderData?.createdAt}
                              timeToStop={5}
                              handlePress={() => openApprovedTimerModal()}
                              disabled={
                                singleOrderData?.user?._id === loginUserID
                              }
                              status="pending"
                              refetchSingleOrder={refetchSingleOrder}
                            />
                          </View>
                        )} */}
                        {/* THIS IS APPROVAL TIMER */}
                        {/* {singleOrderData?.status === 'PENDING' && (
                          <View style={[a.justify_end, a.align_end]}>
                            <Timer
                              timeStamp={singleOrderData?.approvedAt}
                              timeToStop={10}
                              handlePress={() => openUserPayTimerModal()}
                              disabled={
                                singleOrderData?.user?._id !== loginUserID
                              }
                              status="approved"
                              refetchSingleOrder={refetchSingleOrder}
                            />
                          </View>
                        )} */}
                      </View>
                    </View>

                    {singleOrderData?.user?._id === loginUserID ? (
                      <View
                        style={[
                          a.flex_row,
                          a.align_center,
                          a.gap_xs,
                          a.mt_md,
                          a.mb_md,
                        ]}>
                        <Text style={[a.text_md]}>
                          {
                            singleOrderData?.currencyPair?.currencyPair
                              ?.tradingCurrency
                          }
                        </Text>
                        <Text style={[a.text_md]}>
                          {addCommas(
                            roundToUp(
                              Number(
                                singleOrderData?.currencyPair?.rate
                                  ?.tradingCurrencyRate?.$numberDecimal,
                              ),
                              2,
                            ),
                          )}
                        </Text>
                        <Text style={[a.text_md]}>=</Text>
                        <Text style={[a.text_md]}>
                          {
                            singleOrderData?.currencyPair?.currencyPair
                              ?.targetCurrency
                          }
                        </Text>
                        <Text style={[a.text_md]}>
                          {addCommas(
                            roundToUp(
                              Number(
                                singleOrderData?.currencyPair?.rate
                                  ?.targetCurrencyRate?.$numberDecimal,
                              ),
                              2,
                            ),
                          )}
                        </Text>
                      </View>
                    ) : (
                      <View
                        style={[
                          a.flex_row,
                          a.align_center,
                          a.gap_xs,
                          a.mt_md,
                          a.mb_md,
                        ]}>
                        <Text style={[a.text_md]}>
                          {
                            singleOrderData?.currencyPair?.currencyPair
                              ?.tradingCurrency
                          }
                        </Text>
                        <Text style={[a.text_md]}>
                          {addCommas(
                            roundToUp(
                              Number(
                                singleOrderData?.currencyPair?.rate
                                  ?.tradingCurrencyRate?.$numberDecimal,
                              ),
                              2,
                            ),
                          )}
                        </Text>
                        <Text style={[a.text_md]}>=</Text>
                        <Text style={[a.text_md]}>
                          {
                            singleOrderData?.currencyPair?.currencyPair
                              ?.targetCurrency
                          }
                        </Text>
                        <Text style={[a.text_md]}>
                          {addCommas(
                            roundToUp(
                              Number(
                                singleOrderData?.currencyPair?.rate
                                  ?.targetCurrencyRate?.$numberDecimal,
                              ),
                              2,
                            ),
                          )}
                        </Text>
                      </View>
                    )}

                    {/* ------------------ CUSTOMER INFORMATION ------------------------------------------*/}
                    {singleOrderData?.user?._id === loginUserID ? (
                      <View style={[a.mt_lg]}>
                        <View
                          style={[
                            a.border,
                            a.rounded_sm,
                            a.px_xs,
                            a.py_md,
                            {
                              borderColor: t.palette.contrast_25,
                              borderWidth: 1.5,
                            },
                          ]}>
                          <View
                            style={[
                              a.flex_row,
                              a.justify_between,
                              a.align_center,
                              a.my_lg,
                            ]}>
                            <Text style={[a.text_md]}>
                              <Trans>Agent Name</Trans>
                            </Text>
                            <Text
                              style={[
                                a.text_md,
                                a.font_medium,
                                {maxWidth: 200, flexShrink: 1},
                              ]}
                              ellipsizeMode="tail"
                              numberOfLines={8}>
                              {singleOrderData?.currencyPair?.user?.firstName}{' '}
                              {singleOrderData?.currencyPair?.user?.lastName}
                            </Text>
                          </View>
                          <OrderTextInfo
                            title={_(msg`Order Number`)}
                            text={singleOrderData?.orderNumber}
                            withCurrency={false}
                            canCopyText={true}
                            style={[a.mt_sm]}
                          />

                          <OrderTextInfo
                            title={_(msg`You'll Pay`)}
                            text={addCommas(
                              roundToUp(
                                Number(
                                  singleOrderData?.amountToBePaidByCustomer
                                    ?.$numberDecimal,
                                ),
                                2,
                              ),
                            )}
                            currency={singleOrderData?.customerCurrency}
                            withCurrency={true}
                            style={[a.mt_2xl]}
                          />
                          <OrderTextInfo
                            title={_(msg`Amount We'll Convert`)}
                            text={addCommas(
                              Number(
                                singleOrderData?.customerAmountToTransact
                                  ?.$numberDecimal,
                              ),
                            )}
                            currency={singleOrderData?.customerCurrency}
                            withCurrency={true}
                            style={[a.mt_2xl]}
                          />
                          <OrderTextInfo
                            title={_(msg`Service Charge`)}
                            text={addCommas(
                              roundToDown(serviceChargeCustomer, 2),
                            )}
                            currency={singleOrderData?.customerCurrency}
                            withCurrency={true}
                            style={[a.mt_2xl]}
                          />

                          <OrderTextInfo
                            title={_(msg`You'll Receive`)}
                            text={addCommas(
                              Number(
                                singleOrderData?.traderAmountToTransact
                                  ?.$numberDecimal,
                              ),
                            )}
                            currency={singleOrderData?.traderCurrency}
                            withCurrency={true}
                            style={[a.mt_2xl]}
                          />

                          <View
                            style={[
                              a.flex_row,
                              a.justify_between,
                              a.align_center,
                              a.mt_2xl,
                            ]}>
                            <Text style={[a.font_normal, a.text_md]}>
                              <Trans>Date</Trans>
                            </Text>
                            <FormattedDate
                              createdAt={singleOrderData?.createdAt}
                            />
                          </View>
                          {(singleOrderData?.isApproved ||
                            singleOrderData?.status === 'APPROVED' ||
                            singleOrderData?.status === 'SUCCESS') && (
                            <>
                              <View
                                style={[
                                  a.mt_xl,
                                  a.border_b,
                                  a.rounded_xs,
                                  a.flex_1,
                                  {
                                    borderColor: t.palette.contrast_25,
                                    borderWidth: 1,
                                  },
                                ]}
                              />
                              {singleOrderData?.status === 'SUCCESS' ? (
                                <View
                                  style={[
                                    a.flex_row,
                                    a.gap_2xs,
                                    a.align_center,
                                    a.justify_center,
                                    a.my_xl,
                                  ]}>
                                  <Text
                                    style={[
                                      a.font_bold,
                                      {color: t.palette.primary_600},
                                    ]}>
                                    {singleOrderData?.traderCurrency}{' '}
                                    {addCommas(
                                      Number(
                                        singleOrderData?.traderAmountToTransact
                                          ?.$numberDecimal,
                                      ),
                                    )}{' '}
                                  </Text>
                                  <Text>
                                    <Trans>
                                      has been deposited into your wallet
                                    </Trans>
                                  </Text>
                                </View>
                              ) : (
                                <View
                                  style={[
                                    a.flex_row,
                                    a.gap_2xs,
                                    a.align_center,
                                    a.justify_center,
                                    a.my_xl,
                                  ]}>
                                  <Text>
                                    {singleOrderData?.status !==
                                    'PROCESSING' ? (
                                      <Trans>You'll pay</Trans>
                                    ) : (
                                      <Trans>You have paid</Trans>
                                    )}
                                  </Text>

                                  <Text style={[a.font_bold]}>
                                    {singleOrderData?.customerCurrency}{' '}
                                    {addCommas(
                                      roundToUp(
                                        Number(
                                          singleOrderData
                                            ?.amountToBePaidByCustomer
                                            ?.$numberDecimal,
                                        ),
                                        2,
                                      ),
                                    )}
                                  </Text>
                                </View>
                              )}
                              <View
                                style={[
                                  // a.my_sm,
                                  a.border_b,
                                  a.rounded_xs,
                                  a.flex_1,
                                  {
                                    borderColor: t.palette.contrast_25,
                                    borderWidth: 1,
                                  },
                                ]}
                              />
                            </>
                          )}
                          {singleOrderData?.status === 'PROCESSING' && (
                            <>
                              <Text style={[a.font_bold]}>
                                <Trans>Merchant Account Information</Trans>
                              </Text>
                              <OrderTextInfo
                                title={_(msg`Account Name`)}
                                text={
                                  singleOrderData?.currencyPair?.paymentDetails
                                    ?.accountName
                                }
                                withCurrency={false}
                              />

                              <OrderTextInfo
                                title={_(msg`Account Number`)}
                                text={
                                  singleOrderData?.currencyPair?.paymentDetails
                                    ?.accountNumber
                                }
                                withCurrency={false}
                                style={[a.mt_lg]}
                              />
                              <OrderTextInfo
                                title={_(msg`Currency`)}
                                text={
                                  singleOrderData?.currencyPair?.paymentDetails
                                    ?.currency
                                }
                                withCurrency={false}
                                style={[a.mt_lg]}
                              />
                              <OrderTextInfo
                                title={_(msg`Bank Name`)}
                                text={
                                  singleOrderData?.currencyPair?.paymentDetails
                                    ?.bankName
                                }
                                withCurrency={false}
                                style={[a.mt_lg]}
                              />
                            </>
                          )}
                        </View>

                        {/* NOTE  */}
                        {singleOrderData?.status === 'APPROVED' && (
                          <View>
                            <View>
                              <View style={[a.mt_lg]}>
                                <View
                                  style={[
                                    a.border,
                                    a.rounded_sm,
                                    a.px_xs,
                                    a.py_md,
                                    {
                                      borderColor: t.palette.contrast_25,
                                      borderWidth: 1.5,
                                    },
                                  ]}>
                                  <Text
                                    style={[
                                      a.font_bold,
                                      a.text_md,
                                      a.text_center,
                                      a.rounded_xs,
                                      {
                                        backgroundColor: t.palette.warning_200,
                                        width: 50,
                                      },
                                    ]}>
                                    <Trans>Note</Trans>
                                  </Text>
                                  <UserNote containerStyle={a.mt_xs}>
                                    <Text style={[]}>
                                      <Trans>
                                        Payment is to be completed within
                                      </Trans>{' '}
                                      <Text style={[a.font_bold]}>
                                        <Trans>10 minutes</Trans>
                                      </Text>{' '}
                                      <Trans>of placing an order</Trans>
                                    </Text>
                                  </UserNote>
                                </View>
                              </View>
                            </View>
                          </View>
                        )}

                        {singleOrderData?.status === 'PENDING' && (
                          <View>
                            <View>
                              <View style={[a.mt_lg]}>
                                <View
                                  style={[
                                    a.border,
                                    a.rounded_sm,
                                    a.px_xs,
                                    a.py_md,
                                    {
                                      borderColor: t.palette.contrast_25,
                                      borderWidth: 1.5,
                                    },
                                  ]}>
                                  <Text
                                    style={[
                                      a.font_bold,
                                      a.text_md,
                                      a.text_center,
                                      a.rounded_xs,
                                      {
                                        backgroundColor: t.palette.warning_200,
                                        width: 50,
                                      },
                                    ]}>
                                    <Trans>Note</Trans>
                                  </Text>
                                  <UserNote containerStyle={a.mt_xs}>
                                    <Text>
                                      <Trans>
                                        We'll notify you when this order is
                                        approved by the merchant.
                                      </Trans>
                                    </Text>
                                  </UserNote>
                                  <UserNote containerStyle={a.mt_xs}>
                                    <Text>
                                      <Trans>
                                        Pull down to refresh the page when you
                                        receive approval notification.
                                      </Trans>
                                    </Text>
                                  </UserNote>
                                </View>
                              </View>
                            </View>
                          </View>
                        )}

                        {/* END OF NOTE  */}
                        {/* =========================AGENT INFORMATION========================= */}
                      </View>
                    ) : (
                      <>
                        <View>
                          <View style={[a.mt_lg]}>
                            <View
                              style={[
                                a.border,
                                a.rounded_sm,
                                a.px_xs,
                                a.py_md,
                                {
                                  borderColor: t.palette.contrast_25,
                                  borderWidth: 1.5,
                                },
                              ]}>
                              <OrderTextInfo
                                title={_(msg`Order Number`)}
                                text={singleOrderData?.orderNumber}
                                withCurrency={false}
                                canCopyText={true}
                                style={[a.mt_sm]}
                              />

                              <OrderTextInfo
                                title={_(msg`You'll Pay`)}
                                text={addCommas(
                                  roundToUp(
                                    Number(
                                      singleOrderData?.amountToBePaidByTrader
                                        ?.$numberDecimal,
                                    ),
                                    2,
                                  ),
                                )}
                                currency={singleOrderData?.traderCurrency}
                                withCurrency={true}
                                style={[a.mt_2xl]}
                              />
                              <OrderTextInfo
                                title={_(msg`Amount We'll Convert`)}
                                text={addCommas(
                                  Number(
                                    singleOrderData?.traderAmountToTransact
                                      ?.$numberDecimal,
                                  ),
                                )}
                                currency={singleOrderData?.traderCurrency}
                                withCurrency={true}
                                style={[a.mt_2xl]}
                              />
                              <OrderTextInfo
                                title={_(msg`Service Charge`)}
                                text={addCommas(
                                  roundToDown(serviceChargeTrader, 2),
                                )}
                                currency={singleOrderData?.traderCurrency}
                                withCurrency={true}
                                style={[a.mt_2xl]}
                              />

                              <OrderTextInfo
                                title={_(msg`You'll Receive`)}
                                text={addCommas(
                                  Number(
                                    singleOrderData?.customerAmountToTransact
                                      ?.$numberDecimal,
                                  ),
                                )}
                                currency={singleOrderData?.customerCurrency}
                                withCurrency={true}
                                style={[a.mt_2xl]}
                              />

                              <View
                                style={[
                                  a.flex_row,
                                  a.justify_between,
                                  a.align_center,
                                  a.mt_2xl,
                                ]}>
                                <Text style={[a.font_normal, a.text_md]}>
                                  <Trans>Date</Trans>
                                </Text>
                                <FormattedDate
                                  createdAt={singleOrderData?.createdAt}
                                />
                              </View>
                              <View>
                                {(singleOrderData?.status === 'SUCCESS' ||
                                  singleOrderData?.status === 'PROCESSING') && (
                                  <>
                                    <View
                                      style={[
                                        a.mt_xl,
                                        a.border_b,
                                        a.rounded_xs,
                                        a.flex_1,
                                        {
                                          borderColor: t.palette.contrast_25,
                                          borderWidth: 1,
                                        },
                                      ]}
                                    />
                                    {(singleOrderData?.status === 'SUCCESS' ||
                                      singleOrderData?.status ===
                                        'PROCESSING') && (
                                      <View
                                        style={[
                                          a.flex_row,
                                          a.gap_2xs,
                                          a.align_center,
                                          a.justify_center,
                                          a.my_lg,
                                        ]}>
                                        <Text>
                                          <Text
                                            style={[
                                              a.font_bold,
                                              {color: t.palette.primary_600},
                                            ]}>
                                            {singleOrderData?.customerCurrency}{' '}
                                            {addCommas(
                                              Number(
                                                singleOrderData
                                                  ?.customerAmountToTransact
                                                  ?.$numberDecimal,
                                              ),
                                            )}{' '}
                                          </Text>
                                          <Text>
                                            <Trans>
                                              has been deposited into your
                                            </Trans>{' '}
                                            <Text
                                              style={[
                                                a.font_bold,
                                                {color: t.palette.primary_600},
                                              ]}>
                                              {singleOrderData
                                                ?.customerVirtualWallet
                                                ?.paymentSource ===
                                              'WALLET_FUNDS'
                                                ? _(msg`wallet`)
                                                : singleOrderData?.currencyPair
                                                    ?.paymentDetails?.bankName}
                                            </Text>
                                          </Text>{' '}
                                          <Text>
                                            <Trans>account</Trans>
                                          </Text>
                                        </Text>
                                      </View>
                                    )}
                                    <View
                                      style={[
                                        a.border_b,
                                        a.rounded_xs,
                                        a.flex_1,
                                        {
                                          borderColor: t.palette.contrast_25,
                                          borderWidth: 1,
                                        },
                                      ]}
                                    />
                                  </>
                                )}
                              </View>

                              {(singleOrderData?.status === 'SUCCESS' ||
                                singleOrderData?.status === 'PROCESSING') &&
                                singleOrderData?.customerVirtualWallet
                                  ?.paymentSource === 'OFFLINE' && (
                                  <View>
                                    <OrderTextInfo
                                      title={_(msg`Account Number`)}
                                      text={
                                        singleOrderData?.currencyPair
                                          ?.paymentDetails?.accountName
                                      }
                                      withCurrency={false}
                                    />

                                    <OrderTextInfo
                                      title={_(msg`Account Number`)}
                                      text={
                                        singleOrderData?.currencyPair
                                          ?.paymentDetails?.accountNumber
                                      }
                                      withCurrency={false}
                                      style={[a.mt_lg]}
                                    />
                                    <OrderTextInfo
                                      title={_(msg`Currency`)}
                                      text={
                                        singleOrderData?.currencyPair
                                          ?.paymentDetails?.currency
                                      }
                                      withCurrency={false}
                                      style={[a.mt_lg]}
                                    />
                                    <OrderTextInfo
                                      title={_(msg`Bank Name`)}
                                      text={
                                        singleOrderData?.currencyPair
                                          ?.paymentDetails?.bankName
                                      }
                                      withCurrency={false}
                                      style={[a.mt_lg]}
                                    />
                                  </View>
                                )}
                            </View>
                          </View>
                        </View>

                        {singleOrderData?.status === 'APPROVED' && (
                          <View>
                            <View>
                              <View style={[a.mt_lg]}>
                                <View
                                  style={[
                                    a.border,
                                    a.rounded_sm,
                                    a.px_xs,
                                    a.py_md,
                                    {
                                      borderColor: t.palette.contrast_25,
                                      borderWidth: 1.5,
                                    },
                                  ]}>
                                  <Text
                                    style={[
                                      a.font_bold,
                                      a.text_md,
                                      a.text_center,
                                      a.rounded_xs,
                                      {
                                        backgroundColor: t.palette.warning_200,
                                        width: 50,
                                      },
                                    ]}>
                                    <Trans>Note</Trans>
                                  </Text>
                                  <UserNote containerStyle={a.mt_xs}>
                                    <Text>
                                      <Trans>
                                        Wait for customer to complete payment.
                                      </Trans>
                                    </Text>
                                  </UserNote>
                                  <UserNote containerStyle={a.mt_xs}>
                                    <Text>
                                      <Trans>
                                        Pull down to refresh the page when you
                                        receive a notification.
                                      </Trans>
                                    </Text>
                                  </UserNote>
                                </View>
                              </View>
                            </View>
                          </View>
                        )}

                        {singleOrderData?.status === 'PENDING' && (
                          <View>
                            <View>
                              <View style={[a.mt_lg]}>
                                <View
                                  style={[
                                    a.border,
                                    a.rounded_sm,
                                    a.px_xs,
                                    a.py_md,
                                    {
                                      borderColor: t.palette.contrast_25,
                                      borderWidth: 1.5,
                                    },
                                  ]}>
                                  <Text
                                    style={[
                                      a.font_bold,
                                      a.text_md,
                                      a.text_center,
                                      a.rounded_xs,
                                      {
                                        backgroundColor: t.palette.warning_200,
                                        width: 50,
                                      },
                                    ]}>
                                    <Trans>Note</Trans>
                                  </Text>
                                  <UserNote containerStyle={a.mt_xs}>
                                    <Text style={[]}>
                                      <Trans>
                                        Order is to be approved within 5 minutes
                                      </Trans>
                                    </Text>
                                  </UserNote>
                                  <UserNote containerStyle={a.mt_xs}>
                                    <Text>
                                      <Trans>
                                        Pull down to refresh the page when you
                                        receive a notification.
                                      </Trans>
                                    </Text>
                                  </UserNote>
                                </View>
                              </View>
                            </View>
                          </View>
                        )}

                        {singleOrderData?.status === 'PROCESSING' &&
                          singleOrderData?.customerVirtualWallet
                            ?.paymentSource === 'OFFLINE' && (
                            <View>
                              <View>
                                <View style={[a.mt_lg]}>
                                  <View
                                    style={[
                                      a.border,
                                      a.rounded_sm,
                                      a.px_xs,
                                      a.py_md,
                                      {
                                        borderColor: t.palette.contrast_25,
                                        borderWidth: 1.5,
                                      },
                                    ]}>
                                    <Text
                                      style={[
                                        a.font_bold,
                                        a.text_md,
                                        a.text_center,
                                        a.rounded_xs,
                                        {
                                          backgroundColor:
                                            t.palette.warning_200,
                                          width: 50,
                                        },
                                      ]}>
                                      <Trans>Note</Trans>
                                    </Text>
                                    <UserNote containerStyle={a.mt_xs}>
                                      <Text>
                                        <Trans>
                                          Make sure to verify the exact amount
                                          before release of funds.
                                        </Trans>
                                      </Text>
                                    </UserNote>
                                    <UserNote containerStyle={a.mt_xs}>
                                      <Text>
                                        <Trans>
                                          Make sure to verify the sender's name
                                        </Trans>{' '}
                                        <Text style={[a.font_bold]}>
                                          {singleOrderData?.senderName ||
                                            `${singleOrderData?.user?.firstName} ${singleOrderData?.user?.lastName}`}
                                        </Text>{' '}
                                        <Text>before releasing funds.</Text>
                                      </Text>
                                    </UserNote>
                                  </View>
                                </View>
                              </View>
                            </View>
                          )}
                      </>
                    )}
                  </View>
                </View>
              )}
            </>
          )}
        </Layout.Content>

        {/* {singleOrderData && (
          <View style={[{backgroundColor: t.palette.contrast_25}]}>
            {singleOrderData.status !== 'CANCELLED' &&
              singleOrderData.status !== 'SUCCESS' && (
                <>
                  {singleOrderData?.user?._id === loginUserID ? (
                    <View style={[a.px_lg]}>
                      <SingleOrderButtonCustomer
                        singleOrderData={singleOrderData}
                        showSingleOrderHistoryCancelOrderMagicModal={
                          showSingleOrderHistoryCancelOrderMagicModal
                        }
                        handleChooseOrderpaymentSourceCustomer={
                          handleChooseOrderpaymentSourceCustomer
                        }
                      />
                    </View>
                  ) : (
                    <>
                      <SingleOrderButtonMerchant
                        singleOrderData={singleOrderData}
                        showSingleOrderHistoryCancelOrderMagicModal={
                          showSingleOrderHistoryCancelOrderMagicModal
                        }
                        showSingleOrderHistoryMerchantReleaseFundMagicModal={
                          showSingleOrderHistoryMerchantReleaseFundMagicModal
                        }
                        approveCustomerOrder={approveCustomerOrder}
                      />
                    </>
                  )}
                </>
              )}
          </View>
        )} */}
      </Layout.Screen>

      {/* <CustomerConfirmOrderPaymentModeModal
        dialogControl={customerConfirmOrderPaymentModeModalControl}
        refetchSingleOrder={refetchSingleOrder}
        singleOrderData={singleOrderData}
        id={_id}
      />
      <ApprovedCustomerOrderModal
        dialogControl={approvedCustomerOrderModalControl}
        refetchSingleOrder={refetchSingleOrder}
        singleOrderData={singleOrderData}
        id={_id}
      />

      <SingleOrderHistoryCancelOrderModal
        dialogControl={singleOrderHistoryCancelOrderModalControl}
        refetchSingleOrder={refetchSingleOrder}
        id={_id}
      />

      <TimerModal userType={userType} dialogControl={timerModalControl} /> */}
    </>
  )
}
