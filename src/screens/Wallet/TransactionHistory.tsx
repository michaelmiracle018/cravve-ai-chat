import {useCallback, useRef, useState} from 'react'
import {Dimensions, View} from 'react-native'
import {msg, Trans} from '@lingui/macro'
import {useLingui} from '@lingui/react'
import {useNavigation} from '@react-navigation/native'

import {HITSLOP_20, HITSLOP_30} from '#/lib/constants'
import {useInitialNumToRender} from '#/lib/hooks/useInitialNumToRender'
import {type NavigationProp} from '#/lib/routes/types'
import {isIOS, isNative} from '#/platform/detection'
import {useSetMinimalShellMode} from '#/state/shell'
import {List, type ListMethods} from '#/view/com/util/List'
import {LoadLatestBtn} from '#/view/com/util/load-latest/LoadLatestBtn'
import {atoms as a, useTheme} from '#/alf'
import {Button, ButtonIcon} from '#/components/Button'
// import {Loader} from '#/components/Loader'
import * as Dialog from '#/components/Dialog'
import TransactionTypeDialog from '#/components/dialogs/TransactionTypeDialog'
// import withdrawalCountriesJson from '../../../assets/countries/withdrawalCountries.json'
import {useHeaderOffset} from '#/components/hooks/useHeaderOffset'
import {ArrowLeft_Stroke2_Corner0_Rounded} from '#/components/icons/Arrow'
import * as Layout from '#/components/Layout'
import RenderFooter from '#/components/RenderFooter'
import {Text} from '#/components/Typography'
import {Entypo} from '#/constants/icons'
import RenderTransaction from './features/RenderTransaction'
import TransactionHistoryTab from './features/TransactionHistoryTab'

export default function TransactionHistory() {
  const transactionTypeDialogControl = Dialog.useDialogControl()

  const navigation = useNavigation<NavigationProp>()
  const onPressBack = useCallback(() => {
    if (navigation.canGoBack()) {
      navigation.goBack()
    }
  }, [navigation])
  const t = useTheme()
  const {_} = useLingui()
  const [isScrolledDown, setIsScrolledDown] = useState(false)
  const initialNumToRender = useInitialNumToRender()
  const headerOffset = useHeaderOffset()
  const setMinimalShellMode = useSetMinimalShellMode()

  const scrollElRef = useRef<ListMethods>(null)

  const scrollToTop = useCallback(() => {
    scrollElRef.current?.scrollToOffset({
      animated: isNative,
      offset: -headerOffset,
    })
    setMinimalShellMode(false)
  }, [headerOffset, setMinimalShellMode])
  const onPressLoadLatest = useCallback(() => {
    scrollToTop()
  }, [scrollToTop])

  const data = Array.from({length: 100}, (_, i) => ({
    id: i.toString(),
    title: `Item ${i + 1}`,
  }))

  const RenderTransactionHistory = useCallback(() => {
    return <RenderTransaction />
  }, [])

  const MarketFooter = useCallback(() => {
    return <RenderFooter />
  }, [])

  return (
    <>
      <Layout.Screen testID="WalletScreen" style={[t.atoms.bg]}>
        <View
          style={[
            a.px_lg,
            a.flex_row,
            a.justify_between,
            a.align_center,
            a.pb_lg,
          ]}>
          <View style={[a.flex_row, a.align_center, a.gap_sm]}>
            <View style={[a.flex_row, a.align_center]}>
              <Button
                label={_(msg`Go back`)}
                size="small"
                variant="ghost"
                color="secondary"
                shape="square"
                onPress={onPressBack}
                hitSlop={HITSLOP_30}
                style={[
                  {marginLeft: -Layout.BUTTON_VISUAL_ALIGNMENT_OFFSET},
                  a.bg_transparent,
                ]}>
                <ButtonIcon
                  icon={ArrowLeft_Stroke2_Corner0_Rounded}
                  size="lg"
                />
              </Button>

              <Text style={[a.text_md, a.font_heavy, a.leading_tight]}>
                <Trans>Transactions</Trans>
              </Text>
            </View>
          </View>
          <Button
            style={[
              a.justify_center,
              a.align_center,
              a.rounded_full,
              {
                backgroundColor: t.palette.contrast_25,
                width: 42,
                height: 42,
              },
            ]}
            testID=""
            label={_(msg`wallet`)}
            hitSlop={HITSLOP_20}
            color="secondary"
            size="small"
            onPress={() => transactionTypeDialogControl.open()}>
            <Entypo
              name="dots-three-vertical"
              size={18}
              style={[{color: t.palette.contrast_900}]}
            />
          </Button>
        </View>
        <View>
          <TransactionHistoryTab />
        </View>

        <View>
          <List
            keyboardShouldPersistTaps="handled"
            testID={true ? `${'accountWallet'}-flatlist` : undefined}
            ref={scrollElRef}
            data={data}
            keyExtractor={item => item.id}
            renderItem={RenderTransactionHistory}
            ListFooterComponent={MarketFooter}
            // ListHeaderComponent={{}}
            // refreshing={isPTRing}
            // onRefresh={onRefresh}
            // headerOffset={headerOffset}
            // progressViewOffset={progressViewOffset}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={[
              {
                paddingBottom: 100,
                minHeight: Dimensions.get('window').height * 2,
              },
            ]}
            onScrolledDownChange={setIsScrolledDown}
            // onEndReached={onEndReached}
            onEndReachedThreshold={2} // number of posts left to trigger load more
            removeClippedSubviews={true}
            // extraData={extraData}
            // desktopFixedHeight={
            //   desktopFixedHeightOffset ? desktopFixedHeightOffset : true
            // }
            initialNumToRender={initialNumToRender}
            windowSize={9}
            maxToRenderPerBatch={isIOS ? 5 : 1}
            updateCellsBatchingPeriod={40}
            // onItemSeen={onItemSeen}
          />
          {isScrolledDown && (
            <LoadLatestBtn
              onPress={onPressLoadLatest}
              label={_(msg`Load new posts`)}
              showIndicator={true}
              additionalBottomInset={170}
            />
          )}
        </View>
      </Layout.Screen>
      <TransactionTypeDialog dialogControl={transactionTypeDialogControl} />
    </>
  )
}
