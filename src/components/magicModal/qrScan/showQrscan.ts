import {magicModal} from '../utils/magicModalHandler'
import {QrScannerMagicModal} from './QrScannerMagicModal'

export type QrScanResult = {data: string} | null

export async function showQrscan(): Promise<QrScanResult> {
  return magicModal
    .show<QrScanResult>(QrScannerMagicModal, {
      style: {flex: 1},
    })
    .promise.then((hideReturn: any) => hideReturn as QrScanResult)
}
