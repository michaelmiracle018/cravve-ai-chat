import {View} from 'react-native'
import {msg, Trans} from '@lingui/macro'
import {useLingui} from '@lingui/react'
import {useMutation, useQueryClient} from '@tanstack/react-query'

import {atoms as a, useTheme} from '#/alf'
import {Button, ButtonIcon, ButtonText} from '#/components/Button'
import * as Dialog from '#/components/Dialog'
import {TimesLarge_Stroke2_Corner0_Rounded as CloseIcon} from '#/components/icons/Times'
import {Loader} from '#/components/Loader'
import * as toast from '#/components/Toast'
import {Text} from '#/components/Typography'
import {
  FETCHALLMARKETS,
  GET_ALL_ADVERTS,
  SINGLE_CURRENCY_PAIR,
  UPDATE_CURRENCY_PAIR,
} from '#/query-data/querykeys'
import {serviceUpdateCurrencyPair} from '#/services/currencyPair.services'

interface Props {
  dialogControl: Dialog.DialogControlProps
  id: string
}

export default function CancelAutomatedQuoteDialog({dialogControl, id}: Props) {
  const t = useTheme()
  const {_} = useLingui()
  const queryClient = useQueryClient()

  const {mutate, isPending} = useMutation({
    mutationFn: (value: any) => serviceUpdateCurrencyPair(value),
    mutationKey: [UPDATE_CURRENCY_PAIR],
    onSuccess: () => {
      const toastMsg = _(msg`Automatic trade cancelled successfully`)
      toast.show(`${toastMsg}`, {type: 'success'})
      queryClient.invalidateQueries({
        queryKey: [GET_ALL_ADVERTS],
      })
      queryClient.invalidateQueries({
        queryKey: [FETCHALLMARKETS],
      })
      queryClient.invalidateQueries({
        queryKey: [SINGLE_CURRENCY_PAIR, id],
      })

      dialogControl.close()
    },
    onError: () => {
      dialogControl.close()
    },
  })

  const handleCancelAutomaticQuote = () => {
    const data = {
      scheduler: {
        automatedUntil: null,
        setAutomatedTrade: false,
      },
    }
    mutate({id, data})
  }

  return (
    <Dialog.Outer control={dialogControl}>
      <Dialog.Handle />
      <Dialog.ScrollableInner label={'user infor'}>
        <View>
          <View style={[a.justify_end, a.align_end]}>
            <Button
              label={_(msg`Close`)}
              onPress={() => dialogControl.close()}
              size="small"
              //   variant="ghost"
              color="secondary"
              shape="round">
              <ButtonIcon icon={CloseIcon} />
            </Button>
          </View>
          <Text style={[a.font_bold, a.text_lg, a.mb_lg]}>
            <Trans>Cancel Automated Quote</Trans>
          </Text>
          <Text style={[a.text_sm, t.atoms.text_contrast_medium]}>
            <Trans>Are you sure you want to cancel this automatic quote?</Trans>
          </Text>

          <View style={[a.mt_2xl, a.align_center, a.gap_md]}>
            <Button
              style={[a.w_full]}
              label="Login"
              color="negative"
              size="large"
              disabled={isPending}
              onPress={handleCancelAutomaticQuote}>
              <ButtonText>
                <Trans>Cancel</Trans>
              </ButtonText>
              {isPending && <ButtonIcon icon={Loader} />}
            </Button>
            {!isPending && (
              <Button
                style={[a.w_full]}
                label="Login"
                color="secondary"
                size="large"
                disabled={isPending}
                onPress={() => dialogControl.close()}>
                <ButtonText>
                  <Trans>Close</Trans>
                </ButtonText>
              </Button>
            )}
          </View>
        </View>
        <Dialog.Close />
      </Dialog.ScrollableInner>
    </Dialog.Outer>
  )
}
