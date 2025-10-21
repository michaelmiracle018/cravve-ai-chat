import {useCallback, useState} from 'react'
import {View} from 'react-native'
import Animated, {
  LayoutAnimationConfig,
  LinearTransition,
} from 'react-native-reanimated'
import {msg, Trans} from '@lingui/macro'
import {useLingui} from '@lingui/react'

import {useSetThemePrefs, useThemePrefs} from '#/state/shell'
import {atoms as a, native, useAlf, useTheme} from '#/alf'
import {Button, ButtonText} from '#/components/Button'
import {Check_Stroke2_Corner0_Rounded} from '#/components/icons/Check'
import {Phone_Stroke2_Corner0_Rounded as PhoneIcon} from '#/components/icons/Phone'
import {TextSize_Stroke2_Corner0_Rounded as TextSize} from '#/components/icons/TextSize'
import * as Layout from '#/components/Layout'
import {Text} from '#/components/Typography'
import Colors from '#/constants/Colors'

type FontScale = '-2' | '-1' | '0' | '1' | '2'
export default function Appearance() {
  const t = useTheme()
  const {_} = useLingui()
  const {fonts} = useAlf()
  const {setColorMode, setDarkTheme} = useSetThemePrefs()
  const {colorMode, darkTheme} = useThemePrefs()

  function getInitialTheme(
    colorMode: 'system' | 'light' | 'dark',
    darkTheme: 'dim' | 'dark' | null | undefined,
  ): 'system' | 'light' | 'dim' | 'dark' {
    if (colorMode === 'system') return 'system'
    if (colorMode === 'light') return 'light'
    if (colorMode === 'dark') {
      return darkTheme === 'dim' ? 'dim' : 'dark'
    }
    return 'system'
  }

  const [selectedTheme, setSelectedTheme] = useState<
    'system' | 'light' | 'dim' | 'dark'
  >(() => getInitialTheme(colorMode, darkTheme))

  const [selectedFont, setSelectedFont] = useState<FontScale>(
    fonts.scale ?? '0',
  )

  const fontSizes = [
    {name: '-1', label: _(msg`Smaller`), key: 'smaller'},
    {name: '0', label: _(msg`Default`), key: 'default'},
    {name: '1', label: _(msg`Larger`), key: 'larger'},
  ] as const

  const onChangeFontScale = useCallback(
    (value: FontScale) => {
      setSelectedFont(value)
      fonts.setFontScale(value)
    },
    [fonts],
  )

  const themes = [
    {
      key: 'system',
      label: _(msg`Use Device Theme`),
      onPress: () => setColorMode('system'),
    },
    {key: 'light', label: _(msg`Light`), onPress: () => setColorMode('light')},
    {
      key: 'dim',
      label: _(msg`Dim`),
      onPress: () => {
        setColorMode('dark')
        setDarkTheme('dim')
      },
    },
    {
      key: 'dark',
      label: _(msg`Dark`),
      onPress: () => {
        setColorMode('dark')
        setDarkTheme('dark')
      },
    },
  ] as const

  const handleSelect = (themeKey: (typeof themes)[number]['key']) => {
    setSelectedTheme(themeKey)
    const theme = themes.find(t => t.key === themeKey)
    theme?.onPress()
  }

  return (
    <Layout.Screen testID="preferencesThreadsScreen" style={[t.atoms.bg]}>
      <Layout.Header.Outer>
        <Layout.Header.BackButton />
        <Layout.Header.Content>
          <Layout.Header.TitleText>
            <Trans>Appearance</Trans>
          </Layout.Header.TitleText>
        </Layout.Header.Content>
        <Layout.Header.Slot />
      </Layout.Header.Outer>
      <Layout.Content>
        <LayoutAnimationConfig skipExiting skipEntering>
          <View style={[a.mt_5xl, a.px_md]}>
            <View style={[a.flex_row, a.gap_xs, a.align_center, a.mb_xl]}>
              <PhoneIcon />
              <Text style={[a.font_bold, a.text_lg]}>
                <Trans>Color mode</Trans>
              </Text>
            </View>
            {themes.map(theme => {
              const isSelected = selectedTheme === theme.key
              return (
                <Button
                  key={theme.key}
                  size="small"
                  label={`Set theme to "${theme.label}"`}
                  onPress={() => handleSelect(theme.key)}
                  style={[
                    a.flex_row,
                    a.justify_between,
                    a.align_center,
                    a.py_md,
                  ]}>
                  <ButtonText style={[a.text_md]}>{theme.label}</ButtonText>
                  {isSelected && (
                    <Check_Stroke2_Corner0_Rounded
                      width={16}
                      height={16}
                      style={[{color: Colors.light_green}]}
                    />
                  )}
                </Button>
              )
            })}

            <Animated.View layout={native(LinearTransition)} style={[a.mt_5xl]}>
              <View style={[a.flex_row, a.gap_xs, a.align_center, a.mb_xl]}>
                <TextSize />
                <Text style={[a.font_bold, a.text_lg]}>
                  <Trans>Font size</Trans>
                </Text>
              </View>
              {fontSizes.map(size => {
                const isSelected = selectedFont === size.name
                return (
                  <Button
                    key={size.key}
                    size="small"
                    label={`Set font size to ${size.label}`}
                    onPress={() => onChangeFontScale(size.name)}
                    style={[
                      a.flex_row,
                      a.justify_between,
                      a.align_center,
                      a.py_md,
                    ]}>
                    <ButtonText>{size.label}</ButtonText>
                    {isSelected && (
                      <Check_Stroke2_Corner0_Rounded
                        width={16}
                        height={16}
                        style={[{color: Colors.light_green}]}
                      />
                    )}
                  </Button>
                )
              })}
            </Animated.View>
          </View>
        </LayoutAnimationConfig>
      </Layout.Content>
    </Layout.Screen>
  )
}
