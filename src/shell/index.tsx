import { View } from "react-native"

import AllNavigation from "./all-navigation"
import Navigation from "./navigation"

function ShellInner() {
  return (
      <View className="flex-1">
        
        <Navigation /> 
      </View>
  )
}

export function Shell() {
  return (
    <View testID="mobileShellView" className="flex-1">
      <AllNavigation>
        <ShellInner />
      </AllNavigation>
    </View>
  )
}