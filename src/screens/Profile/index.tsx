import {useCallback, useState} from 'react'
import {View} from 'react-native'
import {msg, Trans} from '@lingui/macro'
import {useLingui} from '@lingui/react'
import {useNavigation} from '@react-navigation/native'

import {type NavigationProp} from '#/lib/routes/types'
import {atoms as a, platform, useTheme} from '#/alf'
import {Button, ButtonIcon} from '#/components/Button'
import * as Toggle from '#/components/forms/Toggle'
import {ChevronRight_Stroke2_Corner0_Rounded as ChevronRightIcon} from '#/components/icons/Chevron'
import {Earth_Stroke2_Corner2_Rounded as EarthIcon} from '#/components/icons/Globe'
import {Lock_Stroke2_Corner2_Rounded as LockIcon} from '#/components/icons/Lock'
import {PaintRoller_Stroke2_Corner2_Rounded as PaintRollerIcon} from '#/components/icons/PaintRoller'
import * as Layout from '#/components/Layout'
import * as Prompt from '#/components/Prompt'
import {Text} from '#/components/Typography'
import {Feather, MaterialIcons} from '#/constants/icons'

export default function ProfileScreen() {
  const t = useTheme()
  const {_} = useLingui()
  const navigation = useNavigation<NavigationProp>()
  const [isChecked, setIsChecked] = useState(false)
  const signOutPromptControl = Prompt.usePromptControl()
  const clearCachePromptControl = Prompt.usePromptControl()

  const onToggleOptOut = useCallback(() => {
    setIsChecked(!isChecked)
  }, [isChecked])

  return (
    <>
      <Layout.Screen testID="HomeScreen" style={[t.atoms.bg]}>
        <Layout.Header.Outer>
          <Layout.Header.BackButton />
          <Layout.Header.Content>
            <Layout.Header.TitleText>
              <Trans>Profile</Trans>
            </Layout.Header.TitleText>
          </Layout.Header.Content>
          <Layout.Header.Slot />
        </Layout.Header.Outer>
        <Layout.Content keyboardShouldPersistTaps="handled">
          <View style={[a.px_lg, a.mt_2xl]}>
            <View>
              <View style={[a.justify_center, a.align_center]}>
                <View
                  style={[
                    a.rounded_full,
                    a.justify_center,
                    a.align_center,
                    {width: 80, height: 80},
                    t.atoms.bg_contrast_25,
                  ]}>
                  <Text style={[a.text_xl, a.font_medium]}>M M</Text>
                </View>
                <View>
                  <Text style={[a.font_medium, a.mt_sm, a.text_2xl]}>
                    Miracle Michael
                  </Text>
                </View>
                <Text style={[a.font_bold, a.mt_sm, a.text_md]}>
                  miraclemicael@gmail.com
                </Text>
                <View style={[a.mt_md, a.flex_row, a.gap_xs]}>
                  <View
                    style={[
                      a.pl_sm,
                      a.pr_sm,
                      a.py_xs,
                      a.rounded_lg,
                      {
                        backgroundColor: t.palette.positive_100,
                      },
                    ]}>
                    <Text
                      style={[
                        a.font_bold,
                        {
                          color: t.palette.positive_600,
                        },
                      ]}>
                      <Trans>Verified</Trans>
                    </Text>
                  </View>

                  <View
                    style={[
                      a.pl_sm,
                      a.pr_sm,
                      a.py_xs,
                      a.rounded_lg,
                      {
                        backgroundColor: t.palette.warning_100,
                      },
                    ]}>
                    <Text
                      style={[
                        a.font_bold,
                        {
                          color: t.palette.warning_600,
                        },
                      ]}>
                      <Trans>User</Trans>
                    </Text>
                  </View>
                </View>
              </View>
            </View>
            <View
              style={[
                a.border_b,
                a.rounded_xs,
                a.flex_1,
                a.mt_2xl,
                {borderColor: t.palette.contrast_100, borderWidth: 1},
              ]}
            />
            <View style={[a.px_lg, a.mt_xl]}>
              <View>
                <Button
                  style={[
                    a.justify_between,
                    a.flex_row,
                    a.align_center,
                    a.mb_3xl,
                    a.mt_sm,
                  ]}
                  testID="change password"
                  label={_(msg`Change Password`)}
                  onPress={() => navigation.navigate('ChangePasswordScreen')}>
                  <View style={[a.flex_row, a.gap_sm, a.align_center]}>
                    <Feather
                      name="shield"
                      size={20}
                      style={[{color: t.palette.contrast_900}]}
                    />
                    <Text style={[a.font_medium, a.text_md]}>
                      <Trans>Change Password</Trans>
                    </Text>
                  </View>
                  <ButtonIcon icon={ChevronRightIcon} size="md" />
                </Button>
                <Button
                  style={[
                    a.justify_between,
                    a.flex_row,
                    a.align_center,
                    a.mb_3xl,
                  ]}
                  testID="languages"
                  label={_(msg`Labguages`)}
                  onPress={() => navigation.navigate('LanguaguesScreen')}>
                  <View style={[a.flex_row, a.gap_sm, a.align_center]}>
                    <EarthIcon
                      size="md"
                      style={[{color: t.palette.contrast_900}]}
                    />
                    <Text style={[a.font_medium, a.text_md]}>
                      <Trans>Languages</Trans>
                    </Text>
                  </View>
                  <ButtonIcon icon={ChevronRightIcon} size="md" />
                </Button>
                <Button
                  style={[
                    a.justify_between,
                    a.flex_row,
                    a.align_center,
                    a.mb_3xl,
                  ]}
                  testID="Update Pin"
                  label={_(msg`Update Pin`)}
                  onPress={() => {}}>
                  <View style={[a.flex_row, a.gap_sm, a.align_center]}>
                    <MaterialIcons
                      name="password"
                      size={24}
                      style={[{color: t.palette.contrast_900}]}
                    />
                    <Text style={[a.font_medium, a.text_md]}>
                      <Trans>Update Pin</Trans>
                    </Text>
                  </View>
                  <ButtonIcon icon={ChevronRightIcon} size="md" />
                </Button>
                <Button
                  style={[
                    a.justify_between,
                    a.flex_row,
                    a.align_center,
                    a.mb_3xl,
                  ]}
                  testID="Appearance"
                  label={_(msg`Appearance`)}
                  onPress={() => navigation.navigate('AppearanceScreen')}>
                  <View style={[a.flex_row, a.gap_sm, a.align_center]}>
                    <PaintRollerIcon
                      size="md"
                      style={[{color: t.palette.contrast_900}]}
                    />
                    <Text style={[a.font_medium, a.text_md]}>
                      <Trans>Appearance</Trans>
                    </Text>
                  </View>
                  <ButtonIcon icon={ChevronRightIcon} size="md" />
                </Button>
                <Button
                  style={[
                    a.justify_between,
                    a.flex_row,
                    a.align_center,
                    a.mb_3xl,
                  ]}
                  testID="Check Update"
                  label={_(msg`Check Update`)}
                  onPress={() => {}}>
                  <View style={[a.flex_row, a.gap_sm, a.align_center]}>
                    <Feather
                      name="refresh-cw"
                      size={18}
                      style={[{color: t.palette.contrast_900}]}
                    />
                    <Text style={[a.font_medium, a.text_md]}>
                      <Trans>Check Update</Trans>
                    </Text>
                  </View>
                  <ButtonIcon icon={ChevronRightIcon} size="md" />
                </Button>
                <Toggle.Item
                  disabled={false}
                  value={isChecked}
                  onChange={onToggleOptOut}
                  label={_(msg`set biometrics`)}
                  name="biometrics"
                  style={[
                    // a.py_xs,
                    platform({
                      native: [a.justify_between],
                      web: [a.flex_row_reverse, a.gap_sm],
                    }),
                  ]}>
                  <Toggle.LabelText
                    style={[t.atoms.text, a.font_normal, a.text_md, a.flex_1]}>
                    <View style={[a.flex_row, a.gap_sm, a.align_center]}>
                      <LockIcon
                        size="md"
                        style={[{color: t.palette.contrast_900}]}
                      />
                      <Text style={[a.text_lg]}>
                        <Trans>Biometrics</Trans>
                      </Text>
                    </View>
                  </Toggle.LabelText>
                  <Toggle.Platform />
                </Toggle.Item>
              </View>
            </View>
            <View
              style={[
                a.border_b,
                a.rounded_xs,
                a.flex_1,
                a.mt_md,
                {borderColor: t.palette.contrast_100, borderWidth: 1},
              ]}
            />

            <Button
              style={[a.justify_between, a.flex_row, a.align_center, a.mt_3xl]}
              testID="Check Update"
              label={_(msg`Check Update`)}
              onPress={() => signOutPromptControl.open()}>
              <View style={[a.flex_row, a.gap_sm, a.align_center]}>
                <MaterialIcons
                  name="logout"
                  size={20}
                  style={[{color: t.palette.negative_500}]}
                />
                <Text
                  style={[
                    a.font_medium,
                    a.text_md,
                    {color: t.palette.negative_500},
                  ]}>
                  <Trans>Logout</Trans>
                </Text>
              </View>
              {/* <Feather name="x" size={24} style={[{color: t.palette.negative_500}]} /> */}
            </Button>

            <Button
              style={[
                a.justify_between,
                a.flex_row,
                a.align_center,
                a.mb_3xl,
                a.mt_3xl,
              ]}
              testID="Clear Cache"
              label={_(msg`Clear Cache`)}
              onPress={() => clearCachePromptControl.open()}>
              <Text style={[a.font_medium, a.text_md]}>
                <Trans>Clear Cache</Trans>
              </Text>
              <ButtonIcon icon={ChevronRightIcon} size="md" />
            </Button>
            <Button
              style={[a.justify_between, a.flex_row, a.align_center, a.mb_3xl]}
              testID="Privacy & Policy"
              label={_(msg`Privacy & Policy`)}
              onPress={() => {}}>
              <Text style={[a.font_medium, a.text_md]}>
                <Trans>Privacy & Policy</Trans>
              </Text>
              <ButtonIcon icon={ChevronRightIcon} size="md" />
            </Button>
            <Button
              style={[a.justify_between, a.flex_row, a.align_center, a.mb_3xl]}
              testID="Terms & Conditions"
              label={_(msg`Terms & Conditions`)}
              onPress={() => {}}>
              <Text style={[a.font_medium, a.text_md]}>
                <Trans>Terms & Conditions</Trans>
              </Text>
              <ButtonIcon icon={ChevronRightIcon} size="md" />
            </Button>
            <Text style={[a.text_lg, a.font_bold]}>Version 1.15</Text>
          </View>
        </Layout.Content>
      </Layout.Screen>
      <Prompt.Basic
        control={signOutPromptControl}
        title={_(msg`Sign out?`)}
        description={_(msg`You will be signed out of your account.`)}
        onConfirm={() => {}}
        confirmButtonCta={_(msg`Sign out`)}
        cancelButtonCta={_(msg`Cancel`)}
        confirmButtonColor="negative"
      />
      <Prompt.Basic
        control={clearCachePromptControl}
        title={_(msg`Clear cache?`)}
        description={_(msg`Do you want to clear cache?`)}
        onConfirm={() => {}}
        confirmButtonCta={_(msg`Clear`)}
        cancelButtonCta={_(msg`Cancel`)}
        confirmButtonColor="negative"
      />
    </>
  )
}
