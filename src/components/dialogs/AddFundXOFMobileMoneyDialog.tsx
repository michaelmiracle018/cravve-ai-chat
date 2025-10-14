import {View} from 'react-native'
import {msg, Trans} from '@lingui/macro'
import {useLingui} from '@lingui/react'

import TransactionHistoryTextInfo from '#/screens/Wallet/features/TransactionHistoryTextInfo'
import {atoms as a, useTheme} from '#/alf'
import * as Dialog from '#/components/Dialog'
import {addCommas} from '#/utils/addCommas'
import {useOpenLink} from '#/utils/inAppBrowser'
import {Button, ButtonText} from '../Button'
import {Text} from '../Typography'

interface Props {
  dialogControl: Dialog.DialogControlProps
  amount: number
  charges: number
  link: string
  currency: string
}

export default function AddFundXOFMobileMoneyDialog({
  dialogControl,
  link,
  charges,
  currency,
  amount,
}: Props) {
  const t = useTheme()
  const {_} = useLingui()
  const openLink = useOpenLink()

  return (
    <Dialog.Outer control={dialogControl}>
      <Dialog.Handle />
      <Dialog.ScrollableInner label={'user infor'}>
        <View>
          <Text style={[a.text_lg, a.font_bold]}>
            <Trans>Account Information</Trans>
          </Text>
          <TransactionHistoryTextInfo
            title={_(msg`Amount`)}
            text={addCommas(Number(amount))}
            canCopyText={false}
            currency={currency}
            withCurrency={true}
          />

          <TransactionHistoryTextInfo
            title={_(msg`Charges`)}
            text={addCommas(Number(charges).toFixed(0))}
            canCopyText={false}
            currency={currency}
            withCurrency={true}
          />

          <View style={[a.mt_2xl, a.align_center, a.gap_md]}>
            <Button
              style={[a.w_full, {backgroundColor: t.palette.primary_600}]}
              label="Login"
              color="primary"
              size="large"
              onPress={() => {
                dialogControl.close()
                openLink({
                  url: link,
                  urlType: 'in_app_browser',
                })
              }}>
              <ButtonText>
                <Trans>Continue</Trans>
              </ButtonText>
            </Button>
            <Button
              style={[a.w_full, a.mt_xl]}
              label="Login"
              color="secondary"
              size="large"
              onPress={() => dialogControl.close()}>
              <ButtonText>
                <Trans>Close</Trans>
              </ButtonText>
            </Button>
          </View>
        </View>
        <Dialog.Close />
      </Dialog.ScrollableInner>
    </Dialog.Outer>
  )
}
