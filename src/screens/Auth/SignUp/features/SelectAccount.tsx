import {View} from 'react-native'
import {msg, Trans} from '@lingui/macro'
import {useLingui} from '@lingui/react'
import {type Control, type UseFormSetValue, useWatch} from 'react-hook-form'

import {atoms as a, useTheme} from '#/alf'
import {Button} from '#/components/Button'
import {Text} from '#/components/Typography'
import {AntDesign, Ionicons} from '#/constants/icons'
import {type userSignUpProps} from '..'

type Props = {
  nextFormStep: () => void
  setValue: UseFormSetValue<userSignUpProps>
  reset: () => void
  control: Control<userSignUpProps, any>
}

export default function SelectAccount({
  nextFormStep,
  setValue,
  reset,
  control,
}: Props) {
  const t = useTheme()
  const {_} = useLingui()
  const watchAccountName = useWatch({
    control,
    name: 'accountName',
  })

  const accountData = [
    {
      title: _(msg`Personal Account`),
      description: _(msg`Trade fx quotes with verified merchants.`),
      accountName: 'INDIVIDUAL',
    },
    {
      title: _(msg`Agent Account`),
      description: _(msg`Create fx quotes and trade with users.`),
      accountName: 'BUSINESS',
    },
  ]

  return (
    <>
      <View>
        <Text style={[a.text_2xl, a.font_bold]}>
          <Trans>Choose an account type</Trans>
        </Text>
        {accountData.map(account => {
          return (
            <Button
              style={[
                a.border,
                // t.atoms.border_contrast_low,
                a.my_lg,
                a.rounded_lg,
                {
                  borderWidth: 1,
                  borderColor:
                    account.accountName === watchAccountName
                      ? t.palette.primary_400
                      : t.palette.contrast_500,
                },
              ]}
              key={account.title}
              label={_(msg`account selection`)}
              onPress={() => {
                reset()
                setValue('accountName', account.accountName, {
                  shouldValidate: false,
                })
                nextFormStep()
              }}>
              <View>
                <View
                  style={[
                    a.p_sm,
                    a.flex_row,
                    a.justify_center,
                    a.align_center,
                    a.gap_md,
                  ]}>
                  <View>
                    {account.accountName === 'BUSINESS' ? (
                      <Ionicons
                        name="briefcase-outline"
                        size={35}
                        style={[t.atoms.text_contrast_high]}
                      />
                    ) : (
                      <AntDesign
                        name="user"
                        size={35}
                        style={[t.atoms.text_contrast_high]}
                      />
                    )}
                  </View>
                  <View>
                    <Text style={[a.text_xl, a.font_medium]}>
                      {account.title}
                    </Text>
                    <Text style={[a.mt_sm]}>{account.description}</Text>
                  </View>
                </View>
              </View>
            </Button>
          )
        })}
      </View>
      {/* <BecomeAnAgentDialog dialogControl={becomeAnAgentDialogControl} /> */}
    </>
  )
}
