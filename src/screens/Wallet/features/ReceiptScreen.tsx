import {type JSX, useMemo, useState} from 'react'
import {ActivityIndicator, View} from 'react-native'
import {File, Paths} from 'expo-file-system'
import * as Print from 'expo-print'
import * as Sharing from 'expo-sharing'
import {Trans} from '@lingui/macro'
import {useQuery} from '@tanstack/react-query'

import {atoms as a, useTheme} from '#/alf'
import {Button, ButtonText} from '#/components/Button'
import {useRefreshOnFocus} from '#/components/hooks/useRefreshOnFocus'
import * as toast from '#/components/Toast'
import {Feather} from '#/constants/icons'
import {FETCH_SPECIFIC_TRANSACTION_HISTORY} from '#/query-data/querykeys'
import {serviceGetSpecificTransactionHistory} from '#/services/transaction.history.services'
import {type SpecificTransactionsHistoryProps} from '#/types'
import {addCommas} from '#/utils/addCommas'

export default function ReceiptScreen({id}: {id: string}): JSX.Element {
  const [isGenerating, setIsGenerating] = useState(false)

  // Fetch single transaction
  const {
    isLoading,
    isRefetching,
    data,
    refetch: refetchSingleTransactionHistory,
  } = useQuery({
    queryKey: [FETCH_SPECIFIC_TRANSACTION_HISTORY, id],
    refetchOnMount: true,
    queryFn: () => serviceGetSpecificTransactionHistory({id}),
    enabled: !!id,
  })

  const singleTransactionData = useMemo(() => {
    return data ? (data as SpecificTransactionsHistoryProps) : null
  }, [data])

  useRefreshOnFocus(refetchSingleTransactionHistory)

  function formatDate(createdAt: string | Date): string {
    const dateObject = new Date(createdAt)
    return `${dateObject.toLocaleDateString()} ${dateObject.toLocaleTimeString()}`
  }

  const createReceiptHtml = async (): Promise<string> => {
    return `
 <div style="background: #fff; padding: 40px 16px; font-family: 'Segoe UI', Roboto, Arial, sans-serif;">
  <div style="max-width: 640px; margin: auto; background: #ffffff; border-radius: 12px; box-shadow: 0 4px 12px rgba(0,0,0,0.08); padding: 32px;">

    <!-- Brand Header -->
    <div style="text-align: center; margin-bottom: 24px;">
     <div style="display: flex; justify-content: start; align-items: start;">

       <img 
       src="https://res.cloudinary.com/dhzxbh8hx/image/upload/v1758357951/sendafrika-splash_mcjc4q.png" 
       alt="SendAfrika Logo" 
       style="width: 200px; height: 100px; object-fit: contain;" 
       />
      </div>


      <h2 style="margin: 18px 0 0; font-size: 30px; font-weight: 700; color: #111827;">
        ${singleTransactionData?.currency} ${addCommas(Number(singleTransactionData?.amount))}
      </h2>
    </div>

    <!-- Receipt Title -->
    <p style="margin: 20px 0; text-align:center; font-size: 22px; color: #111827; font-weight: 700;">
      Transaction Receipt
    </p>

    <!-- Transaction Table -->
    <table style="width: 100%; border-collapse: collapse; font-size: 14px; color: #374151;">
      <tbody>
        <tr style="background: #f9fafb;">
          <td style="padding: 12px 16px; font-weight: 600;">Transaction ID</td>
          <td style="padding: 12px 16px; color: #2563eb; font-weight: 500; text-align: right;">${singleTransactionData?.transactionId}</td>
        </tr>
        <tr>
          <td style="padding: 12px 16px; font-weight: 600;">Transaction Type</td>
          <td style="padding: 12px 16px; text-align: right;">${singleTransactionData?.transactionType}</td>
        </tr>
        <tr style="background: #f9fafb;">
          <td style="padding: 12px 16px; font-weight: 600;">Amount</td>
          <td style="padding: 12px 16px; text-align: right;">${addCommas(Number(singleTransactionData?.amount))} ${singleTransactionData?.currency}</td>
        </tr>
        <tr>
          <td style="padding: 12px 16px; font-weight: 600;">Charges</td>
          <td style="padding: 12px 16px; text-align: right;">${addCommas(Number(singleTransactionData?.additionalCharges))} ${singleTransactionData?.currency}</td>
        </tr>
        <tr style="background: #f9fafb;">
          <td style="padding: 12px 16px; font-weight: 600;">Total Amount</td>
          <td style="padding: 12px 16px; font-weight: 800; color: #111827; text-align: right;">
            ${addCommas(Number(singleTransactionData?.totalAmount))} ${singleTransactionData?.currency}
          </td>
        </tr>

        ${
          singleTransactionData?.paymentDetails
            ? `
        <tr>
          <td style="padding: 12px 16px; font-weight: 600;">Transaction Date</td>
          <td style="padding: 12px 16px; text-align: right;">${formatDate(singleTransactionData?.createdAt)}</td>
        </tr>
        <tr style="background: #f9fafb;">
          <td style="padding: 12px 16px; font-weight: 600;">Account Name</td>
          <td style="padding: 12px 16px; text-align: right;">${singleTransactionData?.paymentDetails?.accountName}</td>
        </tr>
        <tr>
          <td style="padding: 12px 16px; font-weight: 600;">Account Number</td>
          <td style="padding: 12px 16px; text-align: right;">${singleTransactionData?.paymentDetails?.accountNumber}</td>
        </tr>
        <tr style="background: #f9fafb;">
          <td style="padding: 12px 16px; font-weight: 600;">Currency</td>
          <td style="padding: 12px 16px; text-align: right;">${singleTransactionData?.currency}</td>
        </tr>
        <tr>
          <td style="padding: 12px 16px; font-weight: 600;">Bank Name</td>
          <td style="padding: 12px 16px; text-align: right;">${singleTransactionData?.paymentDetails?.bankName}</td>
        </tr>`
            : ''
        }
      </tbody>
    </table>

    <!-- Footer -->
    <hr style="margin: 32px 0; border: none; border-top: 1px solid #e5e7eb;" />
    <p style="text-align: center; font-size: 13px; color: #6b7280; line-height: 1.6; margin: 0;">
      Thank you for using <strong>SENDAFRIKA LTD</strong>.<br />
      For more information, visit <a href="https://web.sendafrika.net/" style="color: #2563eb; text-decoration: none;">sendAfrika</a>
    </p>

  
  </div>
</div>
    `
  }

  const generateAndSharePdf = async (): Promise<void> => {
    if (isGenerating) return
    setIsGenerating(true)

    // const {_} = useLingui()
    try {
      const htmlContent = await createReceiptHtml()
      const {uri} = await Print.printToFileAsync({html: htmlContent})

      if (!uri) {
        toast.show(`Failed to generate PDF file`, {type: 'error'})
        return
      }

      // Create a File object for the temporary source URI
      const sourceFile = new File(uri)

      // Create the destination File object
      const destinationFile = new File(
        Paths.document,
        `SendAfrika-Receipt-${singleTransactionData?.transactionId || Date.now()}.pdf`,
      )

      // Check if the destination file exists and delete it if it does
      const exists = destinationFile.exists
      if (exists) {
        destinationFile.delete()
      }

      // Move the file using the source File object's move method
      sourceFile.move(destinationFile)

      const sharingAvailable = await Sharing.isAvailableAsync()
      if (!sharingAvailable) {
        // const toastMsg = _(msg``)
        toast.show(
          `Sharing is not available. PDF saved at :${destinationFile.uri}`,
          {type: 'warning'},
        )
        return
      }

      await Sharing.shareAsync(destinationFile.uri, {
        UTI: '.pdf',
        mimeType: 'application/pdf',
      })
    } catch (error: any) {
      toast.show(
        `Failed to generate or share receipt: ${error.message || 'Unknown error'}`,
        {type: 'error'},
      )
    } finally {
      setIsGenerating(false)
    }
  }
  const t = useTheme()

  return (
    <View style={[a.px_lg, a.mt_2xl]}>
      <Button
        size="small"
        label={`Customer Service`}
        onPress={generateAndSharePdf}>
        <View style={[a.flex_row, a.align_center, a.gap_sm]}>
          {isGenerating ? (
            <ActivityIndicator size="small" color="#000" />
          ) : (
            <Feather name="share-2" size={24} color={t.palette.contrast_900} />
          )}

          <ButtonText disabled={isLoading || isRefetching || isGenerating}>
            {isGenerating ? (
              <Trans>Generating...</Trans>
            ) : (
              <Trans>Share Receipt</Trans>
            )}
          </ButtonText>
        </View>
      </Button>
    </View>
  )
}
