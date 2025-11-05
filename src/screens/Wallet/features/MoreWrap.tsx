import {ScrollView, StyleSheet, TouchableOpacity, View} from 'react-native'
import {Image} from 'expo-image'
import {LinearGradient} from 'expo-linear-gradient'
import {msg, Trans} from '@lingui/macro'
import {useLingui} from '@lingui/react'
import {useNavigation} from '@react-navigation/native'

import {type NavigationProp} from '#/lib/routes/types'
import {atoms as a, useTheme} from '#/alf'
import {Skeleton} from '#/components/Skeleton'
import * as toast from '#/components/Toast'
import {Text} from '#/components/Typography'
import {Assets_Images} from '#/constants/images'
import {useProfileStore} from '#/stores/profileStore'
import {useWalletStore} from '#/stores/walletStore'

export default function MoreWrap() {
  const t = useTheme()
  const {_} = useLingui()
  const navigation = useNavigation<NavigationProp>()
  const {profileData, isLoadingProfileData} = useProfileStore()
  const {account} = useWalletStore()

  if (isLoadingProfileData) {
    return (
      <View style={[a.flex_row, a.mt_xl]}>
        {[1, 2, 3].map(item => (
          <View key={item} style={[a.px_lg, a.mb_md]}>
            <Skeleton
              style={{
                width: 150,
                height: 130,
                borderRadius: 20,
              }}
            />
          </View>
        ))}
      </View>
    )
  }

  const dataInfo = [
    {
      id: 22,
      title: _(msg`Create naira account`),
      img: Assets_Images.naira_sign,
      route: 'AddFundNGNScreen',
    },
    {
      id: 89,
      title: _(msg`Visit Fx Market`),
      img: Assets_Images.balance_market_trade,
      route: 'Market',
    },
    {
      id: 788800,
      title: _(msg`Generate a payment link`),
      img: Assets_Images.card_link,
      route: 'PaymentLinkScreen',
      isWhite: true,
    },
  ]

  return (
    <View style={[a.mt_xl]}>
      <Text style={[a.text_md, a.font_bold, a.mb_lg]}>
        <Trans>More with sendAfrika</Trans>
      </Text>
      <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        {dataInfo.map(({id, title, img, route, isWhite}) => (
          <TouchableOpacity
            accessibilityRole="button"
            key={id}
            onPress={() => {
              if (route === 'PaymentLinkScreen') {
                toast.show(_(msg`Coming soon!!`), {type: 'info'})
                return
              }
              if (route === 'AddFundNGNScreen') {
                if (
                  profileData?.userProfile?.usegraphAccountStatus ===
                    'ACTIVE' &&
                  account?.accountReference
                ) {
                  toast.show(_(msg`Naira account created already`), {
                    type: 'info',
                  })
                  return
                } else if (
                  account?.accountReference &&
                  profileData?.userProfile?.usegraphAccountStatus === 'PENDING'
                ) {
                  toast.show(
                    _(
                      msg`Account creation pending, please wait a little while`,
                    ),
                    {type: 'info'},
                  )
                  return
                } else {
                  navigation.navigate({name: route as any, params: undefined})
                }
              }
              if (route === 'Market') {
                navigation.navigate({name: route as any, params: undefined})
              }
            }}
            activeOpacity={1}>
            <LinearGradient
              colors={[t.palette.primary_600, t.palette.primary_300]}
              start={{x: 0, y: 0}}
              end={{x: 1, y: 1.5}}
              style={[styles.card, a.flex_row, a.mr_xl]}>
              <View>
                <Text
                  style={[a.text_md, a.font_bold, {color: t.palette.white}]}>
                  {title}
                </Text>
                <View style={[a.mt_xl, a.justify_center, a.align_center]}>
                  {isWhite ? (
                    <Image
                      accessibilityIgnoresInvertColors
                      source={img}
                      style={{
                        width: 50,
                        height: 50,
                        tintColor: t.palette.white,
                      }}
                    />
                  ) : (
                    <Image
                      accessibilityIgnoresInvertColors
                      source={img}
                      style={{width: 50, height: 50}}
                    />
                  )}
                </View>
              </View>
            </LinearGradient>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  )
}

const styles = StyleSheet.create({
  card: {
    width: 200,
    height: 150,
    borderRadius: 16,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 4},
    shadowOpacity: 0.2,
    shadowRadius: 3,
    elevation: 6,
  },
})
