import {useQuery} from '@tanstack/react-query'

import {serviceUserInformation} from '#/services/users.services'
import {USERPROFILE} from './querykeys'

// ?  FETCH USER INFORMATION
export const useGetProfileData = () => {
  return useQuery({
    queryKey: [USERPROFILE],
    queryFn: () => serviceUserInformation(),
    // staleTime: 1000 * 60 * 30,
  })
}
