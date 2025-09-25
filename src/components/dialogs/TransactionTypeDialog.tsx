import {View} from 'react-native'
import {msg, Trans} from '@lingui/macro'
import {useLingui} from '@lingui/react'

import {
  useTransactionsHistorySelector,
  useTransactionsHistorySelectorControl,
} from '#/screens/Wallet/context/transactionHistoryContext'
import {atoms as a, useTheme} from '#/alf'
import * as Dialog from '#/components/Dialog'
import {TimesLarge_Stroke2_Corner0_Rounded as CloseIcon} from '#/components/icons/Times'
import {Button, ButtonIcon} from '../Button'
import {Text} from '../Typography'

interface Props {
  dialogControl: Dialog.DialogControlProps
}

export default function TransactionTypeDialog({dialogControl}: Props) {
  const t = useTheme()
  const {_} = useLingui()
  const {selectTransactionType} = useTransactionsHistorySelector()
  const {setSelectTransactionType} = useTransactionsHistorySelectorControl()
  const transactionType = [
    {
      id: 'djdh33yyYYUHDHHD',
      title: '',
      transSelect: `All`,
      select: 'All',
    },
    {
      id: 'djdh33',
      title: 'CREDIT',
      transSelect: `Credit`,
      select: 'Credit',
    },
    {
      id: 'djhhh9999',
      title: 'DEBIT',
      transSelect: `Debit`,
      select: 'Debit',
    },
    {
      id: 'juisss',
      title: 'REFUND',
      transSelect: `Refund`,
      select: 'Refund',
    },
  ]
  return (
    <Dialog.Outer control={dialogControl}>
      <Dialog.Handle />
      <Dialog.ScrollableInner label={_(msg` user infor`)}>
        <View>
          <View
            style={[a.flex_row, a.justify_between, a.align_center, a.mb_xl]}>
            <Text style={[a.font_normal, a.text_md, a.font_bold]}>
              <Trans>Transaction type</Trans>
            </Text>
            <Button
              label={_(msg`Close`)}
              onPress={() => dialogControl.close()}
              size="small"
              color="secondary"
              shape="round">
              <ButtonIcon icon={CloseIcon} />
            </Button>
          </View>
          <View>
            {transactionType.map(({id, title, select}) => (
              <Button
                style={[
                  a.border,
                  // t.atoms.border_contrast_low,
                  a.my_xl,
                  a.rounded_lg,
                  {
                    borderWidth: 1,
                    borderColor:
                      select === selectTransactionType.select
                        ? t.palette.primary_400
                        : t.palette.contrast_500,
                  },
                ]}
                key={id}
                size="small"
                label={_(msg`account selection`)}
                onPress={() => {
                  setSelectTransactionType({title, select})
                  dialogControl.close()
                }}>
                <View>
                  <View
                    style={[
                      a.p_xs,
                      a.flex_row,
                      a.justify_center,
                      a.align_center,
                      a.gap_md,
                    ]}>
                    <View>
                      <Text style={[a.text_md, a.font_bold]}>{select}</Text>
                    </View>
                  </View>
                </View>
              </Button>
            ))}
          </View>
        </View>
        <Dialog.Close />
      </Dialog.ScrollableInner>
    </Dialog.Outer>
  )
}
