import {axiosInstance} from '#/api/axiosInstance'

// * GET USERS INFORMATION
export async function serviceUserInformation() {
  try {
    const response = await axiosInstance.get('/user/user-profile')
    console.log(response, 'KK')

    const {result} = response?.data
    if (result) return result
    return null
  } catch (error) {
    throw error
  }
}

export async function serviceUserData() {
  try {
    const response = await axiosInstance.get('/user/user-profile')
    const {result} = response?.data
    if (result) return result
    return null
  } catch (error) {
    throw error
  }
}
