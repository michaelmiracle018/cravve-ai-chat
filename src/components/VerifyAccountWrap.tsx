import {useEffect} from 'react'
import {TouchableOpacity, View} from 'react-native'
import {Trans} from '@lingui/macro'

import {atoms as a, useTheme} from '#/alf'
import {ChevronRight_Stroke2_Corner0_Rounded as ChevronRightIcon} from '#/components/icons/Chevron'
import {VERIFICATION_IDENTITY} from '#/api/common/secretKeys'
import {useGetProfileData} from '#/query-data/queries'
import {useAuthStore} from '#/stores/authStore'
import {useProfileStore} from '#/stores/profileStore'
import {useOpenLink} from '#/utils/inAppBrowser'
import {Admonition} from './Admonition'
import {useRefreshOnFocus} from './hooks/useRefreshOnFocus'
import {Text} from './Typography'

export default function VerifyAccountWrap() {
  const t = useTheme()
  const {
    data: profileData,
    isLoading: isLoadingProfileData,
    refetch: refetchProfileData,
  } = useGetProfileData()
  const openLink = useOpenLink()
  const {getUserAccountType} = useAuthStore()

  const setProfileData = useProfileStore(state => state.setProfileData)
  const setIsLoadingProfileData = useProfileStore(
    state => state.setIsLoadingProfileData,
  )

  useEffect(() => {
    setProfileData(profileData ?? null)
  }, [profileData, setProfileData])

  useEffect(() => {
    setIsLoadingProfileData(isLoadingProfileData)
  }, [isLoadingProfileData, setIsLoadingProfileData])

  const handleVerifyIdentity = async () => {
    const queryParams = new URLSearchParams({
      widget_id: VERIFICATION_IDENTITY as string,
      'metadata[userId]': getUserAccountType?.userID,
      'user_data[email]': getUserAccountType?.userEmail,
      'user_data[first_name]': getUserAccountType?.firstName,
      'user_data[last_name]': getUserAccountType?.lastName,
      'user_data[middle_name]': getUserAccountType?.otherNames,
    }).toString()

    const kycLink = `https://identity.dojah.io/?${queryParams}`

    openLink({
      url: kycLink,
      urlType: 'in_app_browser',
    })
  }

  useRefreshOnFocus(refetchProfileData)
  return (
    <View>
      {!isLoadingProfileData &&
        !profileData?.userProfile?.isUserVerified &&
        !profileData?.userProfile?.isUserDetailsMatched && (
          <>
            {/* Not Verified & Not Pending */}
            {!profileData?.userProfile?.isPendingVerification &&
              !profileData?.userProfile?.isUserVerified &&
              !profileData?.userProfile?.isUserDetailsMatched && (
                <TouchableOpacity
                  accessibilityRole="button"
                  onPress={handleVerifyIdentity}
                  activeOpacity={1}
                  style={[a.mb_lg]}>
                  <Admonition type="warning">
                    <View
                      style={[a.flex_row, a.justify_between, a.align_center]}>
                      <Text>
                        <Trans>
                          Complete identity verification to access all services.
                        </Trans>
                      </Text>
                      <ChevronRightIcon
                        style={{color: t.palette.contrast_900}}
                      />
                    </View>
                  </Admonition>
                </TouchableOpacity>
              )}

            {/* Pending Verification */}
            {profileData?.userProfile?.isPendingVerification && (
              <Admonition type="warning" style={[a.mb_lg]}>
                <View style={[a.flex_col, a.justify_between, a.align_center]}>
                  <Text>
                    <Trans>Verification Pending</Trans>
                  </Text>
                  <Text>
                    <Trans>Please wait for verification confirmation.</Trans>
                  </Text>
                </View>
              </Admonition>
            )}
          </>
        )}
    </View>
  )
}
