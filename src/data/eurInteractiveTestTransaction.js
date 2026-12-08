/**
 * Interactive EUR transfer for AccountBalanceEURScreen — from 873.pdf.
 *
 * Sender (Your details): Umer Draz Afzal
 * Recipient: Abdel Rodriguez Marquez
 * Amount: −873 EUR
 *
 * Source stamps (PDF):
 *   created  Dezember 08, 2026 06:10:58 BST
 *   funded   Dezember 08, 2026 06:16:25 BST
 *   paid out Dezember 08, 2026 (date only on PDF)
 *
 * UI timeline display clocks: 06:10 → 06:12 → 06:14 → 06:16 AM
 *
 * Note: PDF prints BST in December (UK winter is normally GMT) — flagged.
 * Confirmation: public/confirmations/abdel-rodriguez-marquez-source.pdf
 */

import { sampleAccountIdentity } from './sampleAccountIdentity.js'

const DATE_STR = '2026-12-08T06:10:58+00:00' // Tuesday, December 08, 2026
const DATE_LABEL = 'Tuesday, December 08'

// UI timeline clocks (12-hour AM) — matches first-screenshot pattern:
// 06:10 → 06:12 → 06:14 → 06:16 AM. Source PDF stamps remain on createdAtSource / fundedAtSource.
const TIMELINE_SETUP = `${DATE_LABEL} at 06:10 AM`
const TIMELINE_FUNDED = `${DATE_LABEL} at 06:12 AM`
const TIMELINE_PAYOUT = `${DATE_LABEL} at 06:14 AM`
const TIMELINE_COMPLETION = `${DATE_LABEL} at 06:16 AM`

/** Recipient — 873.pdf Sent to (line-break "Mar quez" normalized). */
const RECIPIENT_FULL = 'ABDEL RODRIGUEZ MARQUEZ'
const RECIPIENT_COMPACT = 'ABDEL RODRIGUEZ MARQUEZ'
const RECIPIENT_TITLE = 'Abdel Rodriguez Marquez'
/** Matches shared prototype identity — display sender only, not a ledger post. */
const SENDER_ACCOUNT_NAME = `${sampleAccountIdentity.fullName}'s`

/**
 * Outgoing −873 EUR interactive transfer from 873.pdf.
 * Clickable → TransferDetailsScreen01/02/03.
 */
export const eurInteractiveTestTransaction = {
  id: 'tx-import-abdel-rodriguez-marquez-873',
  type: 'transfer',
  isInteractiveTest: true,
  isDemo: true,
  isSimulated: false,
  isTimelineUiTest: false,
  unverifiedImport: true,
  importKey: 'import-873-umer-abdel-873',
  // Not part of statement import or posted ledger.
  isStatementImport: false,
  title: RECIPIENT_FULL,
  displayName: RECIPIENT_FULL,
  fullRecipientName: RECIPIENT_FULL,
  compactRecipientName: RECIPIENT_COMPACT,
  listDisplayName: RECIPIENT_FULL,
  titleColor: '#F3F5F1',
  amount: '-873 EUR',
  amountColor: '#F3F5F1',
  listIconKey: 'up',
  dateGroup: DATE_LABEL,
  date: DATE_LABEL,
  dateStr: DATE_STR,
  currency: 'EUR',
  sourceOrder: 0,
  signedAmountMajor: -873,
  // Verified financial source stamps (PDF).
  createdAtSource: 'December 08, 2026 06:10:58 BST',
  fundedAtSource: 'December 08, 2026 06:16:25 BST',
  paidOutAtSource: 'December 08, 2026',
  decemberBstDiscrepancy: true,
  transactionNumber: '#2418285688',
  pdfTransferReferencePrinted: '#2418285688',
  bankingPartnerReference: 'GW26100723803737',
  membershipNumberPrinted: 'P101684505',
  paymentReference: 'UMER DRAZ AFZAL',
  feesLabel: '0.00 EUR',
  recipientReceivedLabel: `${RECIPIENT_FULL} received`,
  senderAccountName: SENDER_ACCOUNT_NAME,
  timelineTimestamp: TIMELINE_SETUP,
  timelineSetupTimestamp: TIMELINE_SETUP,
  timelineFundedTimestamp: TIMELINE_FUNDED,
  timelinePayoutTimestamp: TIMELINE_PAYOUT,
  timelineCompletionTimestamp: TIMELINE_COMPLETION,
  timelineCompletionTitle: "Your transfer's complete",
  timelineCompletionDetail: `We sent 873 EUR to ${RECIPIENT_FULL}.`,
  recipientBankDetails: {
    bankDetailsHeadingName: RECIPIENT_TITLE,
    accountHolderName: RECIPIENT_TITLE,
    swiftBic: 'REVOESM2XXX',
    iban: 'ES43 1583 0001 1690 6157 5277',
    bankNameLines: ['REVOLUT BANK UAB'],
  },
  senderSideBankDetails: {
    iban: 'BE58 9030 1491 1979',
    swiftBic: 'TRWIBEB1XXX',
    accountHolderPrinted: 'Umar Draz Afzal',
    note: 'Paid-out-from identifiers from 873.pdf — PDF prints Umar on this block',
  },
}

/** Lookup helper for deep-link / history restore (not a ledger post). */
export function findEurInteractiveTestTransaction(txId) {
  if (txId === eurInteractiveTestTransaction.id) {
    return eurInteractiveTestTransaction
  }
  return null
}
