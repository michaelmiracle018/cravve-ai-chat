// store/profileStore.ts
import {create} from 'zustand'

interface Profile {
  userProfile: {usegraphAccountStatus: 'PENDING' | 'ACTIVE' | 'FAILED'}
}

interface ProfileState {
  profileData: Profile | null
  isLoadingProfileData: boolean
  setProfileData: (data: Profile | null) => void
  setIsLoadingProfileData: (loading: boolean) => void
}

export const useProfileStore = create<ProfileState>(set => ({
  profileData: null,
  isLoadingProfileData: false,
  setProfileData: data => set({profileData: data}),
  setIsLoadingProfileData: loading => set({isLoadingProfileData: loading}),
}))
