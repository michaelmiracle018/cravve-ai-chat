/* eslint-disable react-hooks/exhaustive-deps */
import {useCallback, useState} from 'react'
import {View} from 'react-native'
import {msg, Trans} from '@lingui/macro'
import {useLingui} from '@lingui/react'
import {useNavigation} from '@react-navigation/native'
import {useQueryClient} from '@tanstack/react-query'

import {useAppVersion} from '#/lib/hooks/useAppVersion'
import {useBiometrics} from '#/lib/hooks/useBiometricAuth'
import {useCheckAvailableBiometrics} from '#/lib/hooks/useCheckAvailableBiometrics'
import {type NavigationProp} from '#/lib/routes/types'
import {useCloseAllActiveElements} from '#/state/util'
import {atoms as a, platform, useTheme} from '#/alf'
import {Button, ButtonIcon} from '#/components/Button'
import * as Dialog from '#/components/Dialog'
import LinkDialog from '#/components/dialogs/LinksDialog'
import * as Toggle from '#/components/forms/Toggle'
import {useRefreshOnFocus} from '#/components/hooks/useRefreshOnFocus'
import {ChevronRight_Stroke2_Corner0_Rounded as ChevronRightIcon} from '#/components/icons/Chevron'
import {Earth_Stroke2_Corner2_Rounded as EarthIcon} from '#/components/icons/Globe'
import {Lock_Stroke2_Corner2_Rounded as LockIcon} from '#/components/icons/Lock'
import {PaintRoller_Stroke2_Corner2_Rounded as PaintRollerIcon} from '#/components/icons/PaintRoller'
import * as Layout from '#/components/Layout'
import {Loader} from '#/components/Loader'
import * as Prompt from '#/components/Prompt'
import {Text} from '#/components/Typography'
import VerifyAccountWrap from '#/components/VerifyAccountWrap'
import {ACCOUNT_TYPE} from '#/api/common/secretKeys'
import {getSecureStorage} from '#/App.native'
import {
  AntDesign,
  Entypo,
  Feather,
  FontAwesome6,
  MaterialCommunityIcons,
  MaterialIcons,
} from '#/constants/icons'
import {useAuthSelectorControls} from '#/context/AuthProvider'
import {useGetProfileData} from '#/query-data/queries'
import {useAuthStore} from '#/stores/authStore'
import {useOpenLink} from '#/utils/inAppBrowser'
import {useAutoLockSelector} from './context/autoLock'
import {
  useProfileSelector,
  useProfileSelectorControls,
} from './context/profileContext'

interface SettingsButtonProps {
  testID?: string
  label: string | React.ReactNode
  onPress: () => void
  leadingIcon?: React.ReactNode
  trailingIcon?: React.ReactNode
}

export default function ProfileScreen() {
  const t = useTheme()
  const {_} = useLingui()
  const navigation = useNavigation<NavigationProp>()
  const {setChecked} = useProfileSelectorControls()
  const {checked} = useProfileSelector()
  const signOutPromptControl = Prompt.usePromptControl()
  const clearCachePromptControl = Prompt.usePromptControl()
  const linkDialogControl = Dialog.useDialogControl()
  const secure = getSecureStorage()
  const {checkBiometrics} = useAuthSelectorControls()
  const {enableBiometricAuth} = useBiometrics()
  const {checkAvailableBiometrics} = useCheckAvailableBiometrics()
  const {logUserOut, removeUserAccountType} = useAuthStore()
  const queryClient = useQueryClient()
  const openLink = useOpenLink()
  const [link, setLink] = useState('')
  const {version} = useAppVersion()
  const closeAllModalsActivity = useCloseAllActiveElements()
  const {autoLockTime} = useAutoLockSelector()

  // ?  FETCH USER INFORmATION
  const {data: profileData, isLoading, refetch} = useGetProfileData()
  const onToggleOptOut = useCallback(() => {
    if (checked === true) {
      toggleEnableSecurity(false)
    } else {
      toggleEnableSecurity(true)
    }
  }, [checked])

  const firstLetter = profileData?.firstName.charAt(0)
  const secondLetter = profileData?.lastName.charAt(0)

  const toggleEnableSecurity = async (userAction: boolean) => {
    const success = await enableBiometricAuth()
    const availableBiometrics = await checkAvailableBiometrics()
    const accountInfo = secure.get<{userID: string}>(ACCOUNT_TYPE)
    if (!availableBiometrics) {
      return
    }
    if (success) {
      secure.set(`${accountInfo?.userID}-userWantExtraSecurity`, userAction)

      setChecked(userAction)
      checkBiometrics()
    } else {
      return
    }
  }

  const handleLogUserOut = async () => {
    secure.delete('VerifyNewDeviceLogin')
    await logUserOut()
    await removeUserAccountType()
    closeAllModalsActivity()
    queryClient.clear()

    navigation.navigate('LoginScreen')
  }

  useRefreshOnFocus(refetch)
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
          <View style={[a.px_lg, a.mt_xl]}>
            <VerifyAccountWrap />
          </View>
          {isLoading ? (
            <Layout.Center
              style={[a.flex_1, a.justify_center, a.align_center, a.mt_5xl]}>
              <Loader size="2xl" color={t.palette.primary_600} />
            </Layout.Center>
          ) : (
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
                    <Text
                      style={[
                        a.text_xl,
                        a.font_medium,
                      ]}>{`${firstLetter} ${secondLetter}`}</Text>
                  </View>
                  <View>
                    <Text style={[a.font_medium, a.mt_sm, a.text_2xl]}>
                      {profileData?.firstName} {profileData?.lastName}
                    </Text>
                  </View>
                  <Text style={[a.font_bold, a.mt_sm, a.text_md]}>
                    {profileData?.email}
                  </Text>
                  <View style={[a.mt_md, a.flex_row, a.gap_xs]}>
                    <View
                      style={[
                        a.pl_sm,
                        a.pr_sm,
                        a.py_xs,
                        a.rounded_lg,
                        {
                          backgroundColor: profileData?.userProfile
                            ?.isUserVerified
                            ? t.palette.positive_100
                            : t.palette.negative_100,
                        },
                      ]}>
                      <Text
                        style={[
                          a.font_medium,
                          a.text_sm,
                          {
                            color: profileData?.userProfile?.isUserVerified
                              ? t.palette.positive_600
                              : t.palette.negative_600,
                          },
                        ]}>
                        {profileData?.userProfile?.isUserVerified ? (
                          <Trans>Verified</Trans>
                        ) : (
                          <Trans>Not Verified</Trans>
                        )}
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
                        {profileData?.userRole?.roleName === 'MERCHANT' ? (
                          <Trans>Agent</Trans>
                        ) : (
                          <Trans>User</Trans>
                        )}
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
                  <ProfileButton
                    testID="change-password"
                    leadingIcon={
                      <Feather
                        name="shield"
                        size={20}
                        style={[{color: t.palette.contrast_900}]}
                      />
                    }
                    trailingIcon={
                      <ButtonIcon icon={ChevronRightIcon} size="md" />
                    }
                    label={_(msg`Change Password`)}
                    onPress={() => navigation.navigate('ChangePasswordScreen')}
                  />

                  <ProfileButton
                    testID="change-password"
                    leadingIcon={
                      <EarthIcon
                        size="md"
                        style={[{color: t.palette.contrast_900}]}
                      />
                    }
                    trailingIcon={
                      <ButtonIcon icon={ChevronRightIcon} size="md" />
                    }
                    label={_(msg`Languages`)}
                    onPress={() => navigation.navigate('LanguaguesScreen')}
                  />

                  <ProfileButton
                    testID="profile"
                    leadingIcon={
                      <MaterialIcons
                        name="password"
                        size={24}
                        style={[{color: t.palette.contrast_900}]}
                      />
                    }
                    trailingIcon={
                      <ButtonIcon icon={ChevronRightIcon} size="md" />
                    }
                    label={_(msg`Update Pin`)}
                    onPress={() => navigation.navigate('UpdatePinScreen')}
                  />
                  <ProfileButton
                    testID="inactivity timer"
                    leadingIcon={
                      <MaterialCommunityIcons
                        name="timer-sand"
                        size={20}
                        style={[{color: t.palette.contrast_900}]}
                      />
                    }
                    trailingIcon={
                      <View style={[a.flex_row, a.align_center]}>
                        <Text style={[a.font_bold]}>{autoLockTime.label}</Text>
                        <ButtonIcon icon={ChevronRightIcon} size="md" />
                      </View>
                    }
                    label={_(msg`Auto Lock`)}
                    onPress={() => navigation.navigate('InActivityTimerScreen')}
                  />
                  <ProfileButton
                    testID="profile"
                    leadingIcon={
                      <PaintRollerIcon
                        size="md"
                        style={[{color: t.palette.contrast_900}]}
                      />
                    }
                    trailingIcon={
                      <ButtonIcon icon={ChevronRightIcon} size="md" />
                    }
                    label={_(msg`Appearance`)}
                    onPress={() => navigation.navigate('AppearanceScreen')}
                  />

                  <ProfileButton
                    testID="profile"
                    leadingIcon={
                      <Feather
                        name="refresh-cw"
                        size={18}
                        style={[{color: t.palette.contrast_900}]}
                      />
                    }
                    trailingIcon={
                      <ButtonIcon icon={ChevronRightIcon} size="md" />
                    }
                    label={_(msg`Check Update`)}
                    onPress={() => navigation.navigate('AppearanceScreen')}
                  />
                  <Toggle.Item
                    disabled={false}
                    value={checked}
                    onChange={onToggleOptOut}
                    label={_(msg`profile`)}
                    name="biometrics"
                    style={[
                      // a.py_xs,
                      platform({
                        native: [a.justify_between],
                        web: [a.flex_row_reverse, a.gap_sm],
                      }),
                    ]}>
                    <Toggle.LabelText
                      style={[
                        t.atoms.text,
                        a.font_normal,
                        a.text_md,
                        a.flex_1,
                      ]}>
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
                style={[
                  a.justify_between,
                  a.flex_row,
                  a.align_center,
                  a.mt_3xl,
                ]}
                testID="profile"
                label={_(msg`profile`)}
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
                style={[
                  a.justify_between,
                  a.flex_row,
                  a.align_center,
                  a.mb_3xl,
                ]}
                testID="Privacy & Policy"
                label={_(msg`Privacy & Policy`)}
                onPress={() =>
                  openLink({
                    url: 'https://web.sendafrika.net/terms/privacy',
                    urlType: 'in_app_browser',
                  })
                }>
                <Text style={[a.font_medium, a.text_md]}>
                  <Trans>Privacy & Policy</Trans>
                </Text>
                <ButtonIcon icon={ChevronRightIcon} size="md" />
              </Button>
              <Button
                style={[
                  a.justify_between,
                  a.flex_row,
                  a.align_center,
                  a.mb_3xl,
                ]}
                testID="Terms & Conditions"
                label={_(msg`Terms & Conditions`)}
                onPress={() =>
                  openLink({
                    url: 'https://web.sendafrika.net/terms/termAndConditions',
                    urlType: 'in_app_browser',
                  })
                }>
                <Text style={[a.font_medium, a.text_md]}>
                  <Trans>Terms & Conditions</Trans>
                </Text>
                <ButtonIcon icon={ChevronRightIcon} size="md" />
              </Button>

              <Text style={[a.text_lg, a.font_bold, a.mb_lg]}>
                <Trans>Follow Us</Trans>
              </Text>

              <View>
                <ProfileButton
                  testID="profile"
                  leadingIcon={
                    <Entypo
                      name="facebook-with-circle"
                      size={24}
                      style={[{color: t.palette.contrast_300}]}
                    />
                  }
                  trailingIcon={
                    <ButtonIcon icon={ChevronRightIcon} size="md" />
                  }
                  label={_(msg`Follow us on Facebook`)}
                  onPress={() => {
                    setLink('https://www.facebook.com/share/1TDRoyjnBa/')
                    linkDialogControl.open()
                  }}
                />
                <ProfileButton
                  testID="profile"
                  leadingIcon={
                    <AntDesign
                      name="x"
                      size={20}
                      style={[{color: t.palette.contrast_300}]}
                    />
                  }
                  trailingIcon={
                    <ButtonIcon icon={ChevronRightIcon} size="md" />
                  }
                  label={_(msg`Follow us on X`)}
                  onPress={() => {
                    setLink(
                      'https://x.com/sendafrika?t=_n64gG67V-K0sVlVyhLFXg&s=09',
                    )
                    linkDialogControl.open()
                  }}
                />
                <ProfileButton
                  testID="profile"
                  leadingIcon={
                    <FontAwesome6
                      name="square-threads"
                      size={24}
                      style={[{color: t.palette.contrast_300}]}
                    />
                  }
                  trailingIcon={
                    <ButtonIcon icon={ChevronRightIcon} size="md" />
                  }
                  label={_(msg`Follow us on Threads`)}
                  onPress={() => {
                    setLink('https://www.threads.com/@send_afrika')
                    linkDialogControl.open()
                  }}
                />
                <ProfileButton
                  testID="profile"
                  leadingIcon={
                    <Entypo
                      name="instagram-with-circle"
                      size={24}
                      style={[{color: t.palette.contrast_300}]}
                    />
                  }
                  trailingIcon={
                    <ButtonIcon icon={ChevronRightIcon} size="md" />
                  }
                  label={_(msg`Follow us on Instagram`)}
                  onPress={() => {
                    setLink(
                      'https://www.instagram.com/send_afrika?igsh=cDFkcHdneW9zZzRk',
                    )
                    linkDialogControl.open()
                  }}
                />
                <ProfileButton
                  testID="profile"
                  leadingIcon={
                    <Entypo
                      name="linkedin-with-circle"
                      size={24}
                      style={[{color: t.palette.contrast_300}]}
                    />
                  }
                  trailingIcon={
                    <ButtonIcon icon={ChevronRightIcon} size="md" />
                  }
                  label={_(msg`Follow us on LinkedIn`)}
                  onPress={() => {
                    setLink('https://www.linkedin.com/company/sendafrika-ltd/')
                    linkDialogControl.open()
                  }}
                />
              </View>
              <Text style={[a.text_lg, a.font_bold]}>Version {version}</Text>
            </View>
          )}
        </Layout.Content>
      </Layout.Screen>
      <Prompt.Basic
        control={signOutPromptControl}
        title={_(msg`Sign out?`)}
        description={_(msg`You will be signed out of your account.`)}
        onConfirm={handleLogUserOut}
        confirmButtonCta={_(msg`Sign out`)}
        cancelButtonCta={_(msg`Cancel`)}
        confirmButtonColor="negative"
      />
      <Prompt.Basic
        control={clearCachePromptControl}
        title={_(msg`Clear cache?`)}
        description={_(msg`Do you want to clear cache?`)}
        onConfirm={() => queryClient.clear()}
        confirmButtonCta={_(msg`Clear`)}
        cancelButtonCta={_(msg`Cancel`)}
        confirmButtonColor="negative"
      />
      <LinkDialog dialogControl={linkDialogControl} link={link} />
    </>
  )
}

export const ProfileButton: React.FC<SettingsButtonProps> = ({
  testID,
  label,
  onPress,
  leadingIcon,
  trailingIcon,
}) => {
  return (
    <Button
      label="profile"
      style={[a.justify_between, a.flex_row, a.align_center, a.mb_2xl, a.mt_sm]}
      testID={testID}
      onPress={onPress}>
      <View style={[a.flex_row, a.gap_sm, a.align_center]}>
        {leadingIcon}
        {<Text style={[a.font_medium, a.text_md]}>{label}</Text>}
      </View>
      <View>{trailingIcon}</View>
    </Button>
  )
}
