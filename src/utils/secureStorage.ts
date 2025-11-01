// secureStorage.ts
import * as Keychain from 'react-native-keychain'
import {
  MMKV,
  useMMKVBoolean,
  useMMKVNumber,
  useMMKVObject,
  useMMKVString,
} from 'react-native-mmkv'

export const STORAGE_KEY_SENDAFRIKA_STORE =
  process.env.EXPO_USE_FAST_SENDAFRIKA_STORE

const SERVICE = 'com.myapp.encryptionKey'
const storeName = STORAGE_KEY_SENDAFRIKA_STORE || 'default_sendafrika_store'
async function getOrCreateEncryptionKey(): Promise<string> {
  const credentials = await Keychain.getGenericPassword({service: SERVICE})
  if (credentials) {
    return credentials.password
  }

  const randomKey =
    Math.random().toString(36).slice(2) + Date.now().toString(36)

  await Keychain.setGenericPassword(storeName, randomKey, {
    service: SERVICE,
    accessible: Keychain.ACCESSIBLE.WHEN_UNLOCKED_THIS_DEVICE_ONLY,
  })

  return randomKey
}

// 🔹 Initialize once and reuse everywhere
let secureStorage: MMKV | null = null

export async function initSecureStorage() {
  if (!secureStorage) {
    const encryptionKey = await getOrCreateEncryptionKey()
    secureStorage = new MMKV({
      id: storeName,
      encryptionKey,
    })
  }
  return secureStorage
}

export const createStorageWrapper = (storage: MMKV) => ({
  set: (key: string, value: string | number | boolean | object) => {
    if (typeof value === 'string') storage.set(key, value)
    else if (typeof value === 'number') storage.set(key, value)
    else if (typeof value === 'boolean') storage.set(key, value)
    else storage.set(key, JSON.stringify(value))
  },

  get: <T = unknown>(key: string): T | undefined => {
    const str = storage.getString(key)
    const num = storage.getNumber(key)
    const bool = storage.getBoolean(key)

    if (str !== undefined) {
      try {
        return JSON.parse(str) as T
      } catch {
        return str as unknown as T
      }
    }
    if (num !== undefined) return num as unknown as T
    if (bool !== undefined) return bool as unknown as T
    return undefined
  },

  contains: (key: string) => storage.contains(key),
  delete: (key: string) => storage.delete(key),
  clearAll: () => storage.clearAll(),
})

/**
 * 🔹 Hooks for direct usage in React components
 */
export const useSecureString = useMMKVString
export const useSecureNumber = useMMKVNumber
export const useSecureBoolean = useMMKVBoolean
export const useSecureObject = useMMKVObject
