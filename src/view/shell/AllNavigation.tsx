import {type ReactNode} from 'react'
import {NavigationContainer} from '@react-navigation/native'

interface Props {
  children: ReactNode
}

export default function AllNavigation({children}: Props) {
  return <NavigationContainer>{children}</NavigationContainer>
}
