import {msg, Trans} from '@lingui/macro'
import {useLingui} from '@lingui/react'
import {useQueryClient} from '@tanstack/react-query'

import {isIOS} from '#/platform/detection'
import {atoms as a} from '#/alf'
import {Button, ButtonText} from '#/components/Button'
import {H1, Text} from '#/components/Typography'
import {useDetachModalControls} from '#/context/DetachModal'
import ModalInner from '../ModalInner'
import {ModalSheetScrollView} from '../ModalsExport'

export const snapPoints = isIOS ? ['38%'] : ['39%']
export const enablePanDownToClose = true
export const deactivateBackDrop = false
export const detach = false
export const bottomInset = 0
export const marginHorizontal = 0
export const enableDynamicSizing = true

export function Component() {
  const queryClient = useQueryClient()
  const {closeDetachModal} = useDetachModalControls()
  const {_} = useLingui()

  const handleClearCache = () => {
    queryClient.clear()
    closeDetachModal()
  }

  return (
    <ModalSheetScrollView>
      <ModalInner>
        <H1 style={[a.text_xl]}>
          <Trans>Clear cache?</Trans>
        </H1>
        <Text style={[a.my_lg, a.text_md]}>
          <Trans>Do you want to clear cache?</Trans>
        </Text>

        <Button
          color="negative"
          size={'large'}
          label={`Confirm`}
          onPress={handleClearCache}
          testID={'confirm'}>
          <ButtonText>{_(msg`Clear`)}</ButtonText>
        </Button>

        <Button
          style={[a.mt_xl]}
          color="secondary"
          size={'large'}
          label={`Confirm`}
          onPress={closeDetachModal}
          testID={'confirm'}>
          <ButtonText>{_(msg`Cancel`)}</ButtonText>
        </Button>
      </ModalInner>
    </ModalSheetScrollView>
  )
}
