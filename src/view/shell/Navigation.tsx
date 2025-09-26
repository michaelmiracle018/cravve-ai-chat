import AuthNavigation from './AuthNavigation'
import MainNavigation from './MainNavigation'

const AuthorizedNavigation = () => {
  const isAuth = true
  if (isAuth) {
    return (
      <>
        <MainNavigation />
      </>
    )
  } else {
    return <AuthNavigation />
  }
}

export default function Navigation() {
  return (
    <>
      <AuthorizedNavigation />
    </>
  )
}
