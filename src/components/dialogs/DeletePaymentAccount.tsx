import {View} from 'react-native'
import {msg, Trans} from '@lingui/macro'
import {useLingui} from '@lingui/react'

import {atoms as a} from '#/alf'
import {Button, ButtonIcon, ButtonText} from '#/components/Button'
import * as Dialog from '#/components/Dialog'
import {TimesLarge_Stroke2_Corner0_Rounded as CloseIcon} from '#/components/icons/Times'
import {Loader} from '#/components/Loader'
import {Text} from '#/components/Typography'

interface Props {
  dialogControl: Dialog.DialogControlProps
}

export default function DeletePaymentAccount({dialogControl}: Props) {
  const {_} = useLingui()
  // const [isChecked, setIsChecked] = useState(false)

  return (
    <Dialog.Outer control={dialogControl}>
      <Dialog.Handle />
      <Dialog.ScrollableInner label={_(msg` user infor`)}>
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
          <View>
            <Text style={[a.text_lg, a.font_bold]}>
              <Trans>Delete Account</Trans>
            </Text>
            <Text style={[a.text_sm, a.mt_sm]}>
              <Trans>
                You will have to add it again as recipient to use it.
              </Trans>
            </Text>
            <View style={[a.mt_md]}>
              <Text style={[a.text_md]}>Miracle Michael</Text>

              <Text style={[a.text_md]}>Access Bank {''} (GHS)</Text>
            </View>
            <View style={[a.mt_2xl, a.align_center, a.gap_md]}>
              <Button
                style={[a.w_full]}
                label="Login"
                color="negative"
                size="large"
                disabled={false}
                onPress={() => {}}>
                <ButtonText>
                  <Trans>Delete</Trans>
                </ButtonText>
              </Button>
              <Button
                style={[a.w_full]}
                label="Login"
                color="secondary"
                size="large"
                disabled={false}
                onPress={() => dialogControl.close()}>
                <ButtonText>
                  <Trans>Cancel</Trans>
                </ButtonText>
                {false && <ButtonIcon icon={Loader} />}
              </Button>
            </View>
          </View>
        </View>
        <Dialog.Close />
      </Dialog.ScrollableInner>
    </Dialog.Outer>
  )
}
