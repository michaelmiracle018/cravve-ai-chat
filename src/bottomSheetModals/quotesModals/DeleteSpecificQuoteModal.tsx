import {View} from 'react-native'
import {msg, Trans} from '@lingui/macro'
import {useLingui} from '@lingui/react'
import {useNavigation} from '@react-navigation/native'
import {useMutation, useQueryClient} from '@tanstack/react-query'

import {type NavigationProp} from '#/lib/routes/types'
import {atoms as a, useTheme} from '#/alf'
import {Button, ButtonIcon, ButtonText} from '#/components/Button'
import {TimesLarge_Stroke2_Corner0_Rounded as CloseIcon} from '#/components/icons/Times'
import {Loader} from '#/components/Loader'
import * as toast from '#/components/Toast'
import {Text} from '#/components/Typography'
import {useDetachModalControls} from '#/context/DetachModal'
import {FETCHALLMARKETS, GET_ALL_ADVERTS} from '#/query-data/querykeys'
import {serviceDeleteCurrencyPair} from '#/services/currencyPair.services'
import ModalInner from '../ModalInner'
import {ModalSheetScrollView} from '../ModalsExport'

export const snapPoints = ['45%']
export const enablePanDownToClose = true
export const deactivateBackDrop = false
export const detach = false
export const bottomInset = 0
export const marginHorizontal = 0
export const enableDynamicSizing = true

export function Component({id}: {id: string}) {
  const t = useTheme()
  const {_} = useLingui()
  const queryClient = useQueryClient()
  const navigation = useNavigation<NavigationProp>()
  const {closeDetachModal} = useDetachModalControls()

  // * DELETE QUOTE
  const {mutate: deleteAd, isPending} = useMutation({
    mutationFn: () => serviceDeleteCurrencyPair(id),
    onSuccess: (data: any) => {
      if (data.statusCode === 200) {
        queryClient.invalidateQueries({
          queryKey: [FETCHALLMARKETS],
        })
        queryClient.invalidateQueries({
          queryKey: [GET_ALL_ADVERTS],
        })
        closeDetachModal()
        toast.show(_(msg`Fx quote deleted successfully`), {type: 'success'})
        navigation.goBack()
      } else {
        closeDetachModal()
      }
    },
    onError: () => {
      closeDetachModal()
    },
  })

  // * DELETING AN ADVERT
  const handleDeleteQuote = async () => {
    deleteAd()
  }

  return (
    <ModalSheetScrollView>
      <ModalInner>
        <View>
          <View style={[a.justify_end, a.align_end]}>
            <Button
              label={_(msg`Close`)}
              onPress={closeDetachModal}
              size="small"
              color="secondary"
              shape="round">
              <ButtonIcon icon={CloseIcon} />
            </Button>
          </View>
          <Text style={[a.font_bold, a.text_lg, a.mb_lg]}>
            <Trans>Delete Quote Details</Trans>
          </Text>
          <Text style={[a.text_sm, t.atoms.text_contrast_medium]}>
            <Trans>
              Deleting this quote will remove it from the fx market?
            </Trans>
          </Text>

          <View style={[a.mt_2xl, a.align_center, a.gap_md]}>
            <Button
              style={[a.w_full]}
              label="Login"
              color="negative"
              size="large"
              disabled={isPending}
              onPress={handleDeleteQuote}>
              <ButtonText>
                <Trans>Delete</Trans>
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
