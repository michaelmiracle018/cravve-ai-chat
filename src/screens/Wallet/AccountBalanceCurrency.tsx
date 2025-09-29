import {useCallback, useRef, useState} from 'react'
import {Dimensions, View} from 'react-native'
import {msg, Trans} from '@lingui/macro'
import {useLingui} from '@lingui/react'

import {useInitialNumToRender} from '#/lib/hooks/useInitialNumToRender'
import {isIOS, isNative} from '#/platform/detection'
import {useSetMinimalShellMode} from '#/state/shell'
import {List, type ListMethods} from '#/view/com/util/List'
import {LoadLatestBtn} from '#/view/com/util/load-latest/LoadLatestBtn'
import {useTheme} from '#/alf'
import {useHeaderOffset} from '#/components/hooks/useHeaderOffset'
import * as Layout from '#/components/Layout'
import AccountBalanceCurrencyWalletHeader from './features/AccountBalanceCurrencyWalletHeader'
import RenderTransactionNew from './features/RenderTransactionNew'

export default function AccountBalanceCurrency() {
  const t = useTheme()
  const {_} = useLingui()
  //   const navigation = useNavigation<NavigationProp>()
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

  const data = Array.from({length: 10}, (_, i) => ({
    id: i.toString(),
    title: `Item ${i + 1}`,
  }))
  const AccountBalanceCurrencyHeader = useCallback(() => {
    return <AccountBalanceCurrencyWalletHeader />
  }, [])

  const RenderTransactionHistory = useCallback(() => {
    return <RenderTransactionNew />
  }, [])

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

      <View>
        <View>
          <List
            keyboardShouldPersistTaps="handled"
            testID={true ? `${'accountWallet'}-flatlist` : undefined}
            ref={scrollElRef}
            data={data}
            keyExtractor={item => item.id}
            renderItem={RenderTransactionHistory}
            ListHeaderComponent={AccountBalanceCurrencyHeader}
            // refreshing={isPTRing}
            // onRefresh={onRefresh}
            // headerOffset={headerOffset}
            // progressViewOffset={progressViewOffset}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={{
              paddingBottom: 200,
              minHeight: Dimensions.get('window').height * 1,
            }}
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
              additionalBottomInset={150}
            />
          )}
        </View>
      </View>
    </Layout.Screen>
  )
}
