import {useCallback} from 'react'
import {View} from 'react-native'
import {msg, Trans} from '@lingui/macro'
import {useLingui} from '@lingui/react'

import {sanitizeAppLanguageSetting} from '#/locale/helpers'
import {APP_LANGUAGES} from '#/locale/languages'
import {useLanguagePrefs, useLanguagePrefsApi} from '#/state/preferences'
import {atoms as a, useTheme} from '#/alf'
import * as Layout from '#/components/Layout'
import * as Select from '#/components/Select'
import {Text} from '#/components/Typography'

export default function Languagues() {
  const t = useTheme()
  const {_} = useLingui()
  const langPrefs = useLanguagePrefs()
  const setLangPrefs = useLanguagePrefsApi()

  const onChangeAppLanguage = useCallback(
    (value: string) => {
      if (!value) return
      if (langPrefs.appLanguage !== value) {
        setLangPrefs.setAppLanguage(sanitizeAppLanguageSetting(value))
      }
    },
    [langPrefs, setLangPrefs],
  )

  return (
    <Layout.Screen testID="PreferencesLanguagesScreen" style={[t.atoms.bg]}>
      <Layout.Header.Outer>
        <Layout.Header.BackButton />
        <Layout.Header.Content>
          <Layout.Header.TitleText>
            <Trans>Languages</Trans>
          </Layout.Header.TitleText>
        </Layout.Header.Content>
        <Layout.Header.Slot />
      </Layout.Header.Outer>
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
            <Select.Root
              value={sanitizeAppLanguageSetting(langPrefs.appLanguage)}
              onValueChange={onChangeAppLanguage}>
              <Select.Trigger label={_(msg`Select app language`)}>
                <Select.ValueText />
                <Select.Icon />
              </Select.Trigger>
              <Select.Content
                renderItem={({label, value}) => (
                  <Select.Item value={value} label={label}>
                    <Select.ItemIndicator />
                    <Select.ItemText>{label}</Select.ItemText>
                  </Select.Item>
                )}
                items={APP_LANGUAGES.map(l => ({
                  label: l.name,
                  value: l.code2,
                }))}
              />
            </Select.Root>
          </View>
        </View>
      </Layout.Content>
    </Layout.Screen>
  )
}
