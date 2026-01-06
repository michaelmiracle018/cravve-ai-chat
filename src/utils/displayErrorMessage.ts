import * as toast from '#/components/Toast'
import {useUpdateAppStore} from '#/stores/updateAppStore'

export function displayErrorMessage(error: any) {
  toast.api.dismiss()
  if (error?.response?.data?.response?.errorType === 'app_version_outdated') {
    useUpdateAppStore.getState().setOutdated(true)

    toast.show(
      'App update is required, kindly update the app on app store or play store',
      {type: 'warning'},
    )
    return
  }
  const errorMessage = error?.response?.data?.message
  if (error?.response?.data?.name === 'TokenExpiredError') {
    toast.show('Session expired, please login to continue.', {type: 'error'})
    return
  }

  if (
    errorMessage === 'Invalid token' ||
    errorMessage === 'Invalid parameters' ||
    errorMessage.includes('Unauthorized')
  ) {
    return
  }
  if (error?.message.includes('Network Error')) {
    toast.show('An error occurred, please try again!', {type: 'error'})
  } else {
    toast.show(`${errorMessage}`, {type: 'error'})
  }
}
