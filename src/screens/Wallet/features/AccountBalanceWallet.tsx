import {useState} from 'react'
import {ScrollView, TouchableOpacity, View} from 'react-native'
import {msg, Trans} from '@lingui/macro'
import {useLingui} from '@lingui/react'
import {useNavigation} from '@react-navigation/native'

import {HITSLOP_20} from '#/lib/constants'
import {type NavigationProp} from '#/lib/routes/types'
import {atoms as a, useTheme} from '#/alf'
import {Button, ButtonText} from '#/components/Button'
import * as ToggleButton from '#/components/forms/ToggleButton'
import {Eye_Stroke2_Corner0_Rounded as Eye} from '#/components/icons/Eye'
import {EyeSlash_Stroke2_Corner0_Rounded as EyeSlash} from '#/components/icons/EyeSlash'
import {Text} from '#/components/Typography'

export default function AccountBalanceWallet() {
  const [showBalance, setShowBalance] = useState(true)
  const [selectAccountType, setSelectAccountType] = useState('MAIN_WALLET')

  const t = useTheme()
  const {_} = useLingui()
  const navigation = useNavigation<NavigationProp>()
  return (
    <View>
      <View
        style={[
          a.px_lg,
          a.flex_row,
          a.justify_between,
          a.align_center,
          a.mb_md,
        ]}>
        <View style={[a.flex_row, a.align_center, a.gap_sm]}>
          <Text style={[a.font_bold, a.text_lg]}>
            <Trans>Account Balance</Trans>
          </Text>
          <View>
            <Button
              style={[
                a.justify_center,
                a.align_center,
                a.rounded_full,
                {
                  backgroundColor: t.palette.contrast_25,
                  width: 35,
                  height: 35,
                },
              ]}
              testID="wallet"
              label={_(msg`wallet`)}
              hitSlop={HITSLOP_20}
              color="secondary"
              size="small"
              onPress={() => {
                setShowBalance(!showBalance)
              }}>
              {showBalance ? (
                <EyeSlash size="md" style={[{color: t.palette.contrast_900}]} />
              ) : (
                <Eye size="md" style={[{color: t.palette.contrast_900}]} />
              )}
            </Button>
          </View>
        </View>
      </View>
      <View style={[a.px_lg, a.mb_md]}>
        <View>
          <View style={[a.gap_sm, a.mt_sm, a.mb_3xl]}>
            <ToggleButton.Group
              label={_(msg`Auth mode`)}
              values={[selectAccountType]}
              onChange={([value]) => setSelectAccountType(value)}>
              <ToggleButton.Button
                name="TRADING_WALLET"
                label={_(msg`TRADING_WALLET`)}>
                <ToggleButton.ButtonText>
                  <Trans>Trading Account</Trans>
                </ToggleButton.ButtonText>
              </ToggleButton.Button>
              <ToggleButton.Button
                name="MAIN_WALLET"
                label={_(msg`MAIN_WALLET`)}>
                <ToggleButton.ButtonText>
                  <Trans>Main Account</Trans>
                </ToggleButton.ButtonText>
              </ToggleButton.Button>
            </ToggleButton.Group>
          </View>

          <View>
            <ScrollView horizontal showsHorizontalScrollIndicator={false}>
              <TouchableOpacity
                accessibilityRole="button"
                style={[
                  a.rounded_md,
                  a.px_md,
                  a.mr_xl,
                  {
                    backgroundColor: t.palette.contrast_25,
                    height: 150,
                    width: 170,
                  },
                ]}
                activeOpacity={1}
                onPress={() =>
                  navigation.navigate('AccountBalanceCurrencyScreen')
                }>
                <View
                  style={[
                    a.flex_col,
                    a.justify_between,
                    a.flex_1,
                    a.align_start,
                  ]}>
                  <View style={[a.flex_row, a.align_center, a.gap_sm]}>
                    <Text style={[a.text_3xl]}>🇬🇭</Text>
                    <ButtonText style={[a.font_bold, a.text_md]}>
                      <Trans>GHS</Trans>
                    </ButtonText>
                  </View>
                  <View style={[a.flex_row, a.gap_xs, a.align_center]}>
                    <Text style={[a.text_xl, a.font_heavy]}>
                      {showBalance ? '0.00' : '****'}
                    </Text>
                  </View>
                </View>
              </TouchableOpacity>
              <TouchableOpacity
                accessibilityRole="button"
                style={[
                  a.rounded_md,
                  a.px_md,
                  a.mr_xl,
                  {
                    backgroundColor: t.palette.contrast_25,
                    height: 150,
                    width: 170,
                  },
                ]}
                activeOpacity={1}
                onPress={() => {}}>
                <View
                  style={[
                    a.flex_col,
                    a.justify_between,
                    a.flex_1,
                    a.align_start,
                  ]}>
                  <View style={[a.flex_row, a.align_center, a.gap_sm]}>
                    <Text style={[a.text_3xl]}>🇳🇬</Text>
                    <ButtonText style={[a.font_bold, a.text_md]}>
                      <Trans>GHS</Trans>
                    </ButtonText>
                  </View>
                  <View style={[a.flex_row, a.gap_xs, a.align_center]}>
                    <Text style={[a.text_xl, a.font_heavy]}>
                      {showBalance ? '0.00' : '****'}
                    </Text>
                  </View>
                </View>
              </TouchableOpacity>
              <TouchableOpacity
                accessibilityRole="button"
                style={[
                  a.rounded_md,
                  a.px_md,
                  {
                    backgroundColor: t.palette.contrast_25,
                    height: 150,
                    width: 170,
                  },
                ]}
                activeOpacity={1}
                onPress={() => {}}>
                <View
                  style={[
                    a.flex_col,
                    a.justify_between,
                    a.flex_1,
                    a.align_start,
                  ]}>
                  <View style={[a.flex_row, a.align_center, a.gap_sm]}>
                    <Text style={[a.text_3xl]}>🇬🇭</Text>
                    <ButtonText style={[a.font_bold, a.text_md]}>
                      <Trans>GHS</Trans>
                    </ButtonText>
                  </View>
                  <View style={[a.flex_row, a.gap_xs, a.align_center]}>
                    <Text style={[a.text_xl, a.font_heavy]}>
                      {showBalance ? '0.00' : '****'}
                    </Text>
                    {/* <ChevronRightIcon style={[{color: t.palette.contrast_900}]} /> */}
                  </View>
                </View>
              </TouchableOpacity>
            </ScrollView>
          </View>
        </View>
      </View>
    </View>
  )
}
