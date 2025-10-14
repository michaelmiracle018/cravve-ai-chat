import * as toast from '#/components/Toast'

export function displayErrorMessage(error: any) {
  const errorMessage = error?.response?.data?.message
  // toast.api.dismiss()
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
