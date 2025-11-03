import {View} from 'react-native'
import {msg, Trans} from '@lingui/macro'
import {useLingui} from '@lingui/react'
import {useNavigation} from '@react-navigation/native'
import {useMutation, useQueryClient} from '@tanstack/react-query'
import {type UseFormReset} from 'react-hook-form'

import {type NavigationProp} from '#/lib/routes/types'
import {atoms as a, useTheme} from '#/alf'
import {Button, ButtonIcon, ButtonText} from '#/components/Button'
import SuccessSign from '#/components/CustomSign/SuccessSign'
import {Loader} from '#/components/Loader'
import * as toast from '#/components/Toast'
import {Text} from '#/components/Typography'
import {useDetachModalControls} from '#/context/DetachModal'
import {AllPAYMENTDETAILS, FILTER_PAYMENT} from '#/query-data/querykeys'
import {servicePostPaymentDetails} from '#/services/payment.services'
import {type CreatePaymentTypeProps} from '#/types'
import ModalInner from '../ModalInner'
import {ModalSheetScrollView} from '../ModalsExport'

export const snapPoints = ['45%']
export const enablePanDownToClose = true
export const deactivateBackDrop = false
export const detach = false
export const bottomInset = 0
export const marginHorizontal = 0
export const enableDynamicSizing = true

interface Props {
  modalType: string
  accountName?: string | any | undefined
  reset: UseFormReset<CreatePaymentTypeProps>
  watchBankName: any
  watchAccountNumber: string | any
  currencyInfo: string | any
  paymentInfo: string | any
  watchAddress: string | any
  watchCountryCFACode: string | any
  countryCode: string | any
  routeFrom: string
}

export function Component({
  modalType,
  accountName,
  reset,
  watchAccountNumber,
  watchAddress,
  watchBankName,
  watchCountryCFACode,
  countryCode,
  currencyInfo,
  paymentInfo,
}: Props) {
  const queryClient = useQueryClient()
  const {closeDetachModal} = useDetachModalControls()
  const {_} = useLingui()
  const t = useTheme()
  const navigation = useNavigation<NavigationProp>()

  // ? CREATE PAYMENT
  const {mutate: mutateCreatePayment, isPending: isCreatingPayment} =
    useMutation({
      mutationFn: (value: any) => servicePostPaymentDetails(value),
      onSuccess: () => {
        queryClient.invalidateQueries({
          queryKey: [AllPAYMENTDETAILS],
        })
        queryClient.invalidateQueries({
          queryKey: [FILTER_PAYMENT],
        })
        closeDetachModal()
        reset()
        toast.show(_(msg`Beneficiary account created successfully`), {
          type: 'success',
        })
        navigation.goBack()
      },
      onError: () => {
        closeDetachModal()
      },
    })

  // FUNCTION TO CREATE PAYMENT
  const handleCreatePayment = () => {
    const bankInfo = watchBankName.split('-')

    let bankName, bankCode
    if (bankInfo.length === 2) {
      bankCode = bankInfo[0]
      bankName = bankInfo.slice(1).join('-')
    } else if (bankInfo.length === 1) {
      bankCode = ''
      bankName = bankInfo[0]
    }
    const newData = {
      accountName: accountName,
      accountNumber: watchAccountNumber,
      currency: currencyInfo,
      bankCode,
      bankName,
    }

    if (currencyInfo === 'XOF') {
      mutateCreatePayment({
        ...newData,
        paymentType: paymentInfo,
        address: watchAddress,
        countryCode: watchCountryCFACode,
      })
    } else {
      mutateCreatePayment({
        ...newData,
        paymentType: paymentInfo === 'MOMO' ? 'MOBILE_MONEY' : 'BANK',
        countryCode,
      })
    }
  }

  return (
    <ModalSheetScrollView>
      <ModalInner>
        <View>
          {modalType === 'verifyUserInfo' && (
            <View>
              <Text style={[a.text_lg, a.font_bold]}>
                <Trans>Verify User Details</Trans>
              </Text>
              <Text style={[a.text_sm, a.mt_md]}>
                <Trans>
                  Please ensure you've provided the right information.
                </Trans>
              </Text>
            </View>
          )}

          {modalType === 'validateUser' && (
            <View style={[a.justify_center, a.align_center]}>
              <SuccessSign />
              <Text style={[a.text_lg, a.font_bold, a.mt_md]}>
                <Trans>Account name is</Trans>
              </Text>
              <Text
                style={[
                  a.text_md,
                  a.font_bold,
                  a.mt_md,
                  {color: t.palette.primary_600},
                ]}>
                {accountName}
              </Text>

              <Text style={[a.text_sm, a.mt_md]}>
                <Trans>Click create to continue</Trans>
              </Text>
            </View>
          )}
          <View style={[a.mt_2xl, a.align_center, a.gap_md]}>
            <Button
              style={[a.w_full, {backgroundColor: t.palette.primary_600}]}
              label="Login"
              color="primary"
              size="large"
              disabled={isCreatingPayment}
              onPress={handleCreatePayment}>
              <ButtonText>
                <Trans>Create Account</Trans>
              </ButtonText>
              {isCreatingPayment && <ButtonIcon icon={Loader} />}
            </Button>
            {!isCreatingPayment && (
              <Button
                style={[a.w_full, a.mt_md]}
                label="Login"
                color="secondary"
                size="large"
                disabled={isCreatingPayment}
                onPress={closeDetachModal}>
                <ButtonText>
                  <Trans>Close</Trans>
                </ButtonText>
              </Button>
            )}
          </View>
        </View>
      </ModalInner>
    </ModalSheetScrollView>
  )
}
