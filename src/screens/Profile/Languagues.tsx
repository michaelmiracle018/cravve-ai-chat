import {useCallback} from 'react'
import {View} from 'react-native'
import {msg, Trans} from '@lingui/macro'
import {useLingui} from '@lingui/react'
import {useNavigation} from '@react-navigation/native'

import {type NavigationProp} from '#/lib/routes/types'
import {sanitizeAppLanguageSetting} from '#/locale/helpers'
import {APP_LANGUAGES} from '#/locale/languages'
import {useLanguagePrefs, useLanguagePrefsApi} from '#/state/preferences'
import {atoms as a, useTheme} from '#/alf'
import {BackButtonHeader} from '#/components/BackButtonHeader'
import {Button, ButtonText} from '#/components/Button'
import {Check_Stroke2_Corner0_Rounded} from '#/components/icons/Check'
import * as Layout from '#/components/Layout'
import {Text} from '#/components/Typography'
import Colors from '#/constants/Colors'

export default function Languagues() {
  const t = useTheme()
  const {_} = useLingui()
  const langPrefs = useLanguagePrefs()
  const setLangPrefs = useLanguagePrefsApi()
  const navigation = useNavigation<NavigationProp>()

  const onChangeAppLanguage = useCallback(
    (value: string) => {
      if (!value) return
      if (langPrefs.appLanguage !== value) {
        setLangPrefs.setAppLanguage(sanitizeAppLanguageSetting(value))
      }
    },
    [langPrefs, setLangPrefs],
  )

  const onPressBack = () => {
    navigation.goBack()
  }

  return (
    <Layout.Screen testID="PreferencesLanguagesScreen" style={[t.atoms.bg]}>
      <BackButtonHeader
        title={_(msg`Languages`)}
        style={[a.px_md]}
        onPressBack={onPressBack}
      />

      <Layout.Content>
        <View style={[a.px_md]}>
          <Text style={[a.font_bold, a.text_xl, a.mt_xl]}>
            <Trans>App Language</Trans>
          </Text>

          <View style={[a.gap_md, a.w_full, a.mt_xl]}>
            <Text style={[a.leading_snug, a.text_md, a.mb_md]}>
              <Trans>
                Select which language to use for your app's user interface.
              </Trans>
            </Text>

            {APP_LANGUAGES.map((lang, index) => {
              const isSelected = lang.code2 === langPrefs.appLanguage

              return (
                <Button
                  key={`theme-${lang.code2}-${index}`}
                  size="small"
                  label={`Set theme to "${lang.name}"`}
                  onPress={() => onChangeAppLanguage(lang.code2)}
                  style={[
                    a.flex_row,
                    a.justify_between,
                    a.align_center,
                    a.py_md,
                  ]}>
                  <ButtonText style={[a.text_md]}>{lang.name}</ButtonText>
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
          </View>
        </View>
      </Layout.Content>
    </Layout.Screen>
  )
}
