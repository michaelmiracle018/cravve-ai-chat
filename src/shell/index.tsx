import { View } from "react-native"

import AllNavigation from "./all-navigation"
import Navigation from "./navigation"


function ShellInner() {

  return (
    <>
      <View>
        <Navigation />
      </View>


    </>
  )
}

export function Shell() {

  return (
    <View testID="mobileShellView" >
      <AllNavigation>
        <ShellInner />
      </AllNavigation>
    </View>
  )
}
