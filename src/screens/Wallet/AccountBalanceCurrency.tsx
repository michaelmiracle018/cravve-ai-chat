import {type StyleProp, View, type ViewStyle} from 'react-native'
import {msg, Trans} from '@lingui/macro'
import {useLingui} from '@lingui/react'
import {useNavigation} from '@react-navigation/native'

import {type NavigationProp} from '#/lib/routes/types'
import {atoms as a, useTheme} from '#/alf'
import {Button} from '#/components/Button'
import * as Dialog from '#/components/Dialog'
import {PlusLarge_Stroke2_Corner0_Rounded as Plus} from '#/components/icons/Plus'
import * as Layout from '#/components/Layout'
import {Text} from '#/components/Typography'
import {AntDesign} from '#/constants/icons'
import {addCommas} from '#/utils/addCommas'

type ActionButtonProps = {
  icon: React.ReactNode // can be any icon component
  label: string
  onPress: () => void
  style?: StyleProp<ViewStyle>
  testID?: string
  palette: {
    contrast_25: string
    contrast_900: string
  }
}
export default function AccountBalanceCurrency() {
  const t = useTheme()
  const {_} = useLingui()
  const navigation = useNavigation<NavigationProp>()
  const accountBalanceCurrencyDialogControl = Dialog.useDialogControl()

  return (
    <Layout.Screen testID="HomeScreen" style={[t.atoms.bg]}>
      <Layout.Header.Outer>
        <Layout.Header.BackButton />
        <Layout.Header.Content>
          <Layout.Header.TitleText>
            <Trans>Wallet</Trans>
          </Layout.Header.TitleText>
        </Layout.Header.Content>
        <Layout.Header.Slot />
      </Layout.Header.Outer>
      <Layout.Content keyboardShouldPersistTaps="handled">
        <View style={[a.px_lg, a.mt_5xl]}>
          <View style={[a.justify_center, a.align_center]}>
            <View style={[a.flex_row, a.align_center, a.gap_lg]}>
              <Text style={[a.text_5xl]}>🇳🇬</Text>
              <Text style={[a.text_2xl, a.font_medium]}>NGN</Text>
            </View>
            <Text style={[a.font_bold, a.text_2xl, a.mt_md]}>
              {addCommas(Number(40000))}
            </Text>
            <View
              style={[
                a.flex_row,
                a.justify_center,
                a.align_center,
                a.gap_lg,
                a.mt_4xl,
              ]}>
              <View>
                <ActionButton
                  icon={<Plus style={[{color: t.palette.contrast_900}]} />}
                  label={_(msg`Add Funds`)}
                  palette={t.palette}
                  testID={_(msg`Add Funds`)}
                  onPress={() => {
                    navigation.navigate('MoveFundScreen')
                    accountBalanceCurrencyDialogControl.open()
                  }}
                />
              </View>
              <View>
                <ActionButton
                  icon={
                    <AntDesign
                      name="swap"
                      size={20}
                      color={t.palette.contrast_900}
                    />
                  }
                  label={_(msg`Move Funds`)}
                  palette={t.palette}
                  testID={_(msg`Move Funds`)}
                  onPress={() => {
                    navigation.navigate('MoveFundScreen')
                    accountBalanceCurrencyDialogControl.open()
                  }}
                />
              </View>
            </View>
          </View>
        </View>
      </Layout.Content>
    </Layout.Screen>
  )
}

export const ActionButton = ({
  icon,
  label,
  onPress,
  style,
  testID,
  palette,
}: ActionButtonProps) => {
  return (
    <View>
      <Button style={[style]} testID={testID} label={label} onPress={onPress}>
        <View style={[a.flex_col, a.gap_sm, a.align_center]}>
          <View
            style={[
              a.justify_center,
              a.align_center,
              a.rounded_full,
              {
                backgroundColor: palette.contrast_25,
                width: 40,
                height: 40,
              },
            ]}>
            {icon}
          </View>
          <Text style={[a.font_medium, a.text_sm]}>
            <Trans>{label}</Trans>
          </Text>
        </View>
      </Button>
    </View>
  )
}
