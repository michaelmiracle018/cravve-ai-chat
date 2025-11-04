import {View} from 'react-native'
import {msg, Trans} from '@lingui/macro'
import {useLingui} from '@lingui/react'
import {useNavigation} from '@react-navigation/native'

import {type NavigationProp} from '#/lib/routes/types'
import {atoms as a, useTheme} from '#/alf'
import {BackButtonHeader} from '#/components/BackButtonHeader'
import {Button, ButtonText} from '#/components/Button'
import {Check_Stroke2_Corner0_Rounded} from '#/components/icons/Check'
import * as Layout from '#/components/Layout'
import {Text} from '#/components/Typography'
import Colors from '#/constants/Colors'
import {type TimerProps} from '#/types'
import {useAutoLockControls, useAutoLockSelector} from './context/autoLock'

export default function InActivityTimer() {
  const t = useTheme()
  const {_} = useLingui()
  const {autoLockTime} = useAutoLockSelector()
  const {setAutoLockTime} = useAutoLockControls()
  const navigation = useNavigation<NavigationProp>()

  const options = [
    {label: _(msg`Immediately`), value: 'immediately', time: 3},
    {label: _(msg`2 Minutes`), value: '2min', time: 2},
    {label: _(msg`3 Minutes`), value: '3min', time: 3},
    {label: _(msg`5 Minutes`), value: '5min', time: 5},
    {label: _(msg`10 Minutes`), value: '10min', time: 10},
    {label: _(msg`15 Minutes`), value: '15min', time: 15},
    {label: _(msg`30 Minutes`), value: '30min', time: 30},
  ]

  const handleSelect = async (value: TimerProps) => {
    await setAutoLockTime(value)
  }
  const onPressBack = () => {
    navigation.goBack()
  }

  return (
    <Layout.Screen testID="auto lock" style={[t.atoms.bg]}>
      <BackButtonHeader
        title={_(msg`Auto Lock`)}
        style={[a.px_md]}
        onPressBack={onPressBack}
      />
      <Layout.Content>
        <View style={[a.px_lg, a.mt_2xl]}>
          <Text style={[a.font_bold, a.text_lg, a.mb_lg]}>
            <Trans>Lock app after</Trans>
          </Text>
          <View>
            {options.map(option => {
              const isSelected = autoLockTime.value === option.value
              return (
                <Button
                  key={option.label}
                  //   size="large"
                  label={`Set auto-lock to "${option.label}"`}
                  onPress={() => handleSelect(option)}
                  style={[
                    a.py_md,
                    a.mb_md,
                    a.flex_row,
                    a.justify_between,
                    a.align_center,
                    a.py_md,
                  ]}>
                  <ButtonText style={[a.text_md]}>{option.label}</ButtonText>
                  {isSelected && (
                    <Check_Stroke2_Corner0_Rounded
                      width={16}
                      height={16}
                      style={{color: Colors.light_green}}
                    />
                  )}
                </Button>
              )
            })}
          </View>
        </View>
      </Layout.Content>
    </Layout.Screen>
  )
}
