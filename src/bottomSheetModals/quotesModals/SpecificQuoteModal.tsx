import {View} from 'react-native'
import {msg, Trans} from '@lingui/macro'
import {useLingui} from '@lingui/react'
import {useMutation, useQueryClient} from '@tanstack/react-query'

import {
  useQuoteSelector,
  useQuoteSelectorControls,
} from '#/screens/Quotes/context/quoteTabContext'
import {atoms as a, useTheme} from '#/alf'
import {Button, ButtonIcon} from '#/components/Button'
import * as Toggle from '#/components/forms/Toggle'
import {TimesLarge_Stroke2_Corner0_Rounded as CloseIcon} from '#/components/icons/Times'
import {Skeleton} from '#/components/Skeleton'
import * as toast from '#/components/Toast'
import {Text} from '#/components/Typography'
import Colors from '#/constants/Colors'
import {Feather, FontAwesome5} from '#/constants/icons'
import {useModalControls} from '#/context/BottomModal'
import {useDetachModalControls} from '#/context/DetachModal'
import {
  FETCHALLMARKETS,
  GET_ALL_ADVERTS,
  SINGLE_CURRENCY_PAIR,
} from '#/query-data/querykeys'
import {serviceEnableDisableCurrencyPair} from '#/services/currencyPair.services'
import {type SchedulerProps} from '#/types'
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
  id: string
  handleEditAdvert: () => void
  refetch: () => void
  scheduler: SchedulerProps
}

export function Component({
  id,
  handleEditAdvert,
  refetch,
  //   scheduler,
}: Props) {
  const queryClient = useQueryClient()
  const {closeDetachModal, openDetachModal} = useDetachModalControls()
  const {closeModal} = useModalControls()
  const {_} = useLingui()
  const {action} = useQuoteSelector()
  const {setAction} = useQuoteSelectorControls()
  const t = useTheme()

  // * ENABLE AND DISABLE QUOTES
  const {mutate: enableDisableAd, isPending: isLoadingEnableDisable} =
    useMutation({
      mutationFn: ({id, action}: {id: string; action: boolean}) =>
        serviceEnableDisableCurrencyPair({
          id,
          action: action ? 'enable' : 'disable',
        }),
      onSuccess: data => {
        toast.api.dismiss()
        queryClient.invalidateQueries({
          queryKey: [GET_ALL_ADVERTS],
        })
        queryClient.invalidateQueries({
          queryKey: [FETCHALLMARKETS],
        })
        queryClient.invalidateQueries({
          queryKey: [SINGLE_CURRENCY_PAIR],
        })
        if (data === 'market ad enable') {
          setAction({value: true})
          toast.show(_(msg`Fx quote is visible on fx markets`), {
            type: 'success',
          })
        }
        if (data === 'market ad disable') {
          setAction({value: false})
          toast.show(_(msg`Fx quote has now been removed from fx markets`), {
            type: 'success',
          })
        }
        refetch()
      },
    })

  function handleOpenDeleteModal() {
    openDetachModal({name: 'delete-single-quote-modal', id})
  }

  function closeQuoteModal() {
    closeDetachModal()
    closeModal()
  }
  return (
    <ModalSheetScrollView>
      <ModalInner>
        <View>
          <View style={[a.justify_end, a.align_end]}>
            <Button
              label={_(msg`Close`)}
              onPress={closeQuoteModal}
              size="small"
              //   variant="ghost"
              color="secondary"
              shape="round">
              <ButtonIcon icon={CloseIcon} />
            </Button>
          </View>
          <View
            style={[a.flex_row, a.justify_between, a.align_center, a.mt_2xl]}>
            <View style={[a.flex_row, a.align_center, a.gap_sm]}>
              <Text style={[a.text_lg, a.font_bold]}>
                <Trans>This quote is</Trans>
              </Text>

              {isLoadingEnableDisable ? (
                <Skeleton style={[{width: 60, height: 14}]} />
              ) : (
                <View
                  style={[
                    a.pl_sm,
                    a.pr_sm,
                    a.py_xs,
                    a.rounded_sm,
                    {
                      backgroundColor:
                        action.value === true
                          ? Colors.light_green
                          : t.palette.contrast_400,
                    },
                  ]}>
                  <Text
                    style={[
                      a.font_medium,
                      a.text_xs,
                      {
                        color: t.palette.white,
                      },
                    ]}>
                    {action.value === true ? _(msg`Enabled`) : _(msg`Disabled`)}
                  </Text>
                </View>
              )}
            </View>
            <Toggle.Item
              disabled={false}
              value={action.value}
              onChange={() => {
                if (action.value === true) {
                  enableDisableAd({id, action: false})
                } else {
                  enableDisableAd({id, action: true})
                }
              }}
              label={'Toggle quote'}
              name="Toggle quote">
              <Toggle.Switch />
            </Toggle.Item>
          </View>
          <View>
            <Button
              style={[a.justify_between, a.flex_row, a.align_center, a.mt_3xl]}
              testID="Edit fx quote"
              label={_(msg`Edit fx quote`)}
              onPress={() => {
                closeQuoteModal()
                handleEditAdvert()
              }}>
              <View style={[a.flex_row, a.gap_sm, a.align_center]}>
                <View
                  style={[
                    a.justify_center,
                    a.align_center,
                    a.rounded_full,
                    {
                      backgroundColor: t.palette.contrast_25,
                      width: 40,
                      height: 40,
                    },
                  ]}>
                  <FontAwesome5
                    name="edit"
                    size={18}
                    style={[{color: t.palette.contrast_900}]}
                  />
                </View>
                <Text style={[a.font_medium, a.text_lg]}>
                  <Trans>Edit fx quote</Trans>
                </Text>
              </View>
            </Button>
          </View>
          {/* <View>
              <Button
                style={[
                  a.justify_between,
                  a.flex_row,
                  a.align_center,
                  a.mt_3xl,
                ]}
                testID="Set automatic quote"
                label={_(msg`Set automatic quote`)}
                onPress={() => {
                  dialogControl.close()
                  navigation.navigate('AutomaticQuoteScreen', {id, scheduler})
                }}>
                <View style={[a.flex_row, a.gap_sm, a.align_center]}>
                  <View
                    style={[
                      a.justify_center,
                      a.align_center,
                      a.rounded_full,
                      {
                        backgroundColor: t.palette.contrast_25,
                        width: 40,
                        height: 40,
                      },
                    ]}>
                    <Feather
                      name="settings"
                      size={18}
                      style={[{color: t.palette.contrast_900}]}
                    />
                  </View>
                  <Text style={[a.font_medium, a.text_lg]}>
                    <Trans>Set automatic quote</Trans>
                  </Text>
                </View>
              </Button>
            </View> */}
          {/* {scheduler?.setAutomatedTrade && (
              <View>
                <Button
                  style={[
                    a.justify_between,
                    a.flex_row,
                    a.align_center,
                    a.mt_3xl,
                  ]}
                  testID="Cancel automatic quote"
                  label={_(msg`Cancel automatic quote`)}
                  onPress={() => {
                    dialogControl.close()
                  }}>
                  <View style={[a.flex_row, a.gap_sm, a.align_center]}>
                    <View
                      style={[
                        a.justify_center,
                        a.align_center,
                        a.rounded_full,
                        {
                          backgroundColor: t.palette.negative_25,
                          width: 40,
                          height: 40,
                        },
                      ]}>
                      <Ionicons
                        name="close-circle-outline"
                        size={20}
                        style={[{color: t.palette.negative_500}]}
                      />
                    </View>
                    <Text style={[a.font_medium, a.text_lg]}>
                      <Trans>Cancel automatic quote</Trans>
                    </Text>
                  </View>
                </Button>
              </View>
            )} */}
          <View>
            <Button
              style={[a.justify_between, a.flex_row, a.align_center, a.mt_3xl]}
              testID="Delete fx quote"
              label={_(msg`Delete fx quote`)}
              onPress={() => {
                closeQuoteModal()
                handleOpenDeleteModal()
              }}>
              <View style={[a.flex_row, a.gap_sm, a.align_center]}>
                <View
                  style={[
                    a.justify_center,
                    a.align_center,
                    a.rounded_full,
                    {
                      backgroundColor: t.palette.negative_25,
                      width: 40,
                      height: 40,
                    },
                  ]}>
                  <Feather
                    name="trash-2"
                    size={18}
                    style={[{color: t.palette.negative_500}]}
                  />
                </View>
                <Text style={[a.font_medium, a.text_lg]}>
                  <Trans>Delete fx quote</Trans>
                </Text>
              </View>
            </Button>
          </View>
        </View>
      </ModalInner>
    </ModalSheetScrollView>
  )
}
