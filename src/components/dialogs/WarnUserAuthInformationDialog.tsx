import {msg, Trans} from '@lingui/macro'
import {useLingui} from '@lingui/react'

import {atoms as a} from '#/alf'
import * as Dialog from '#/components/Dialog'
import {Text} from '#/components/Typography'
import {Button, ButtonText} from '../Button'

interface Props {
  basic: Dialog.DialogControlProps
  title: string
}

export default function WarnUserAuthInformationDialog({basic, title}: Props) {
  const {_} = useLingui()

  return (
    <Dialog.Outer control={basic}>
      <Dialog.Handle />

      <Dialog.ScrollableInner label={_(msg` user infor`)}>
        <Text style={[a.font_bold, a.text_xl, a.mb_md]}>{title}</Text>
        <Text style={[a.text_sm]}>
          <Trans>
            Please ensure that the provided information should correspond to
            your [Passport or ID Card] information.
          </Trans>
        </Text>
        <Text style={[a.text_sm, a.mt_lg]}>
          <Trans>
            Information provided will be verified against your KYC/KYB (Know
            Your Customer/Know Your Business) verification.
          </Trans>
        </Text>
        <Button
          style={[a.mt_2xl, a.flex_1]}
          label="Cancel"
          color="primary_subtle"
          size="large"
          disabled={false}
          onPress={() => basic.close()}>
          <ButtonText>
            <Trans>Cancel</Trans>
          </ButtonText>
        </Button>
        <Dialog.Close />
      </Dialog.ScrollableInner>
    </Dialog.Outer>
  )
}
