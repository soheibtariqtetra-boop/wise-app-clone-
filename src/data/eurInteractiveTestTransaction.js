/**
 * Interactive EUR transfer for AccountBalanceEURScreen — from 1493.pdf.
 *
 * Sender (Your details / Paid out from): Umer Draz Afzal
 * Recipient: Adam Januszka
 * Amount: −1,493 EUR
 *
 * Source stamps (PDF):
 *   created  December 21, 2026 10:58 BST
 *   funded   December 21, 2026 11:04:25 BST
 *   paid out December 21, 2026 (date only on PDF)
 *
 * UI timeline display clocks: 10:58 → 11:00 → 11:02 → 11:04 AM
 *
 * Note: PDF prints BST in December (UK winter is normally GMT) — flagged.
 * Confirmation: public/confirmations/adam-januszka-source.pdf
 *
 * Prior imports (Carolin 4476, Rolf 3931, Abdel 873) kept below for list / deep-link restore.
 */

import { sampleAccountIdentity } from './sampleAccountIdentity.js'

const DATE_STR = '2026-12-21T10:58:00+00:00' // Monday, December 21, 2026
const DATE_LABEL = 'Monday, December 21'

// UI timeline clocks (12-hour) — same +2 minute pattern as prior imports.
// Source PDF stamps remain on createdAtSource / fundedAtSource.
const TIMELINE_SETUP = `${DATE_LABEL} at 10:58 AM`
const TIMELINE_FUNDED = `${DATE_LABEL} at 11:00 AM`
const TIMELINE_PAYOUT = `${DATE_LABEL} at 11:02 AM`
const TIMELINE_COMPLETION = `${DATE_LABEL} at 11:04 AM`

/** Recipient — 1493.pdf Sent to. */
const RECIPIENT_FULL = 'ADAM JANUSZKA'
const RECIPIENT_COMPACT = 'ADAM JANUSZKA'
const RECIPIENT_TITLE = 'Adam Januszka'
/** Matches shared prototype identity — display sender only, not a ledger post. */
const SENDER_ACCOUNT_NAME = `${sampleAccountIdentity.fullName}'s`

/**
 * Outgoing −1,493 EUR interactive transfer from 1493.pdf.
 * Clickable → TransferDetailsScreen01/02/03.
 */
export const eurInteractiveTestTransaction = {
  id: 'tx-import-adam-januszka-1493',
  type: 'transfer',
  isInteractiveTest: true,
  isDemo: true,
  isSimulated: false,
  isTimelineUiTest: false,
  unverifiedImport: true,
  importKey: 'import-1493-umer-adam-1493',
  // Not part of statement import or posted ledger.
  isStatementImport: false,
  title: RECIPIENT_FULL,
  displayName: RECIPIENT_FULL,
  fullRecipientName: RECIPIENT_FULL,
  compactRecipientName: RECIPIENT_COMPACT,
  listDisplayName: RECIPIENT_FULL,
  titleColor: '#F3F5F1',
  amount: '-1,493 EUR',
  amountColor: '#F3F5F1',
  listIconKey: 'up',
  dateGroup: DATE_LABEL,
  date: DATE_LABEL,
  dateStr: DATE_STR,
  currency: 'EUR',
  sourceOrder: 0,
  signedAmountMajor: -1493,
  // Verified financial source stamps (PDF). Created clock has no seconds on source.
  createdAtSource: 'December 21, 2026 10:58 BST',
  fundedAtSource: 'December 21, 2026 11:04:25 BST',
  paidOutAtSource: 'December 21, 2026',
  decemberBstDiscrepancy: true,
  transactionNumber: '#2475888961',
  pdfTransferReferencePrinted: '#2475888961',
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
  timelineCompletionDetail: `We sent 1,493 EUR to ${RECIPIENT_FULL}.`,
  recipientBankDetails: {
    bankDetailsHeadingName: RECIPIENT_TITLE,
    accountHolderName: RECIPIENT_TITLE,
    swiftBic: 'BYLADEM1REG',
    // PDF print: DE46741514500240460204 → standard 4-char groups
    iban: 'DE46 7415 1450 0240 4602 04',
    bankNameLines: ['Sparkasse Regen-Viechtach'],
  },
  senderSideBankDetails: {
    iban: 'BE58 9030 1491 1979',
    swiftBic: 'TRWIBEB1XXX',
    accountHolderPrinted: 'Umer Draz Afzal',
    note: 'Paid-out-from identifiers from 1493.pdf',
  },
}

/** Prior 4476.pdf import — kept for EUR list / history / deep links. */
export const carolinChristinaSchuberthImportTransfer = {
  id: 'tx-import-carolin-christina-schuberth-4476',
  type: 'transfer',
  isInteractiveTest: false,
  isDemo: true,
  isSimulated: false,
  isTimelineUiTest: false,
  unverifiedImport: true,
  importKey: 'import-4476-umer-carolin-4476',
  isStatementImport: false,
  title: 'CAROLIN CHRISTINA SCHUBERTH',
  displayName: 'CAROLIN CHRISTINA SCHUBERTH',
  fullRecipientName: 'CAROLIN CHRISTINA SCHUBERTH',
  compactRecipientName: 'CAROLIN CHRISTINA SCHUBERTH',
  listDisplayName: 'CAROLIN CHRISTINA SCHUBERTH',
  titleColor: '#F3F5F1',
  amount: '-4,476 EUR',
  amountColor: '#F3F5F1',
  listIconKey: 'up',
  dateGroup: 'Thursday, December 17',
  date: 'Thursday, December 17',
  dateStr: '2026-12-17T12:00:58+00:00',
  currency: 'EUR',
  sourceOrder: 1,
  signedAmountMajor: -4476,
  createdAtSource: 'December 17, 2026 12:00:58 BST',
  fundedAtSource: 'December 17, 2026 12:06:25 BST',
  paidOutAtSource: 'December 17, 2026',
  decemberBstDiscrepancy: true,
  transactionNumber: '#2475885156',
  pdfTransferReferencePrinted: '#2475885156',
  bankingPartnerReference: 'GW26100723803737',
  membershipNumberPrinted: 'P101684505',
  paymentReference: 'UMER DRAZ AFZAL',
  feesLabel: '0.00 EUR',
  recipientReceivedLabel: 'CAROLIN CHRISTINA SCHUBERTH received',
  senderAccountName: SENDER_ACCOUNT_NAME,
  timelineTimestamp: 'Thursday, December 17 at 12:00 PM',
  timelineSetupTimestamp: 'Thursday, December 17 at 12:00 PM',
  timelineFundedTimestamp: 'Thursday, December 17 at 12:02 PM',
  timelinePayoutTimestamp: 'Thursday, December 17 at 12:04 PM',
  timelineCompletionTimestamp: 'Thursday, December 17 at 12:06 PM',
  timelineCompletionTitle: "Your transfer's complete",
  timelineCompletionDetail: 'We sent 4,476 EUR to CAROLIN CHRISTINA SCHUBERTH.',
  recipientBankDetails: {
    bankDetailsHeadingName: 'Carolin Christina Schuberth',
    accountHolderName: 'Carolin Christina Schuberth',
    swiftBic: 'HYVEDEMM289',
    iban: 'DE53 7712 0073 0301 5085 14',
    bankNameLines: ['HypoVereinsbank'],
  },
  senderSideBankDetails: {
    iban: 'BE58 9030 1491 1979',
    swiftBic: 'TRWIBEB1XXX',
    accountHolderPrinted: 'Umer Draz Afzal',
    note: 'Paid-out-from identifiers from 4476.pdf',
  },
}

/** Prior 3931__2_.pdf import — kept for EUR list / history / deep links. */
export const rolfSchneiderImportTransfer = {
  id: 'tx-import-rolf-schneider-3931',
  type: 'transfer',
  isInteractiveTest: false,
  isDemo: true,
  isSimulated: false,
  isTimelineUiTest: false,
  unverifiedImport: true,
  importKey: 'import-3931-umer-rolf-3931',
  isStatementImport: false,
  title: 'ROLF SCHNEIDER',
  displayName: 'ROLF SCHNEIDER',
  fullRecipientName: 'ROLF SCHNEIDER',
  compactRecipientName: 'ROLF SCHNEIDER',
  listDisplayName: 'ROLF SCHNEIDER',
  titleColor: '#F3F5F1',
  amount: '-3,931 EUR',
  amountColor: '#F3F5F1',
  listIconKey: 'up',
  dateGroup: 'Monday, December 14',
  date: 'Monday, December 14',
  dateStr: '2026-12-14T03:42:58+00:00',
  currency: 'EUR',
  sourceOrder: 2,
  signedAmountMajor: -3931,
  createdAtSource: 'December 14, 2026 03:42:58 BST',
  fundedAtSource: 'December 14, 2026 03:48:25 BST',
  paidOutAtSource: 'December 14, 2026',
  decemberBstDiscrepancy: true,
  transactionNumber: '#2475852126',
  pdfTransferReferencePrinted: '#2475852126',
  bankingPartnerReference: 'GW26100723803737',
  membershipNumberPrinted: 'P101684505',
  paymentReference: 'UMER DRAZ AFZAL',
  feesLabel: '0.00 EUR',
  recipientReceivedLabel: 'ROLF SCHNEIDER received',
  senderAccountName: SENDER_ACCOUNT_NAME,
  timelineTimestamp: 'Monday, December 14 at 03:42 AM',
  timelineSetupTimestamp: 'Monday, December 14 at 03:42 AM',
  timelineFundedTimestamp: 'Monday, December 14 at 03:44 AM',
  timelinePayoutTimestamp: 'Monday, December 14 at 03:46 AM',
  timelineCompletionTimestamp: 'Monday, December 14 at 03:48 AM',
  timelineCompletionTitle: "Your transfer's complete",
  timelineCompletionDetail: 'We sent 3,931 EUR to ROLF SCHNEIDER.',
  recipientBankDetails: {
    bankDetailsHeadingName: 'Rolf Schneider',
    accountHolderName: 'Rolf Schneider',
    swiftBic: 'INGDDEFFXXX',
    iban: 'DE41 5001 0517 5442 6284 26',
    bankNameLines: ['ING DiBa'],
  },
  senderSideBankDetails: {
    iban: 'BE58 9030 1491 1979',
    swiftBic: 'TRWIBEB1XXX',
    accountHolderPrinted: 'Umer Draz Afzal',
    note: 'Paid-out-from identifiers from 3931__2_.pdf',
  },
}

/** Prior 873.pdf import — kept for EUR list / history / deep links. */
export const abdelRodriguezMarquezImportTransfer = {
  id: 'tx-import-abdel-rodriguez-marquez-873',
  type: 'transfer',
  isInteractiveTest: false,
  isDemo: true,
  isSimulated: false,
  isTimelineUiTest: false,
  unverifiedImport: true,
  importKey: 'import-873-umer-abdel-873',
  isStatementImport: false,
  title: 'ABDEL RODRIGUEZ MARQUEZ',
  displayName: 'ABDEL RODRIGUEZ MARQUEZ',
  fullRecipientName: 'ABDEL RODRIGUEZ MARQUEZ',
  compactRecipientName: 'ABDEL RODRIGUEZ MARQUEZ',
  listDisplayName: 'ABDEL RODRIGUEZ MARQUEZ',
  titleColor: '#F3F5F1',
  amount: '-873 EUR',
  amountColor: '#F3F5F1',
  listIconKey: 'up',
  dateGroup: 'Tuesday, December 08',
  date: 'Tuesday, December 08',
  dateStr: '2026-12-08T06:10:58+00:00',
  currency: 'EUR',
  sourceOrder: 3,
  signedAmountMajor: -873,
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
  recipientReceivedLabel: 'ABDEL RODRIGUEZ MARQUEZ received',
  senderAccountName: SENDER_ACCOUNT_NAME,
  timelineTimestamp: 'Tuesday, December 08 at 06:10 AM',
  timelineSetupTimestamp: 'Tuesday, December 08 at 06:10 AM',
  timelineFundedTimestamp: 'Tuesday, December 08 at 06:12 AM',
  timelinePayoutTimestamp: 'Tuesday, December 08 at 06:14 AM',
  timelineCompletionTimestamp: 'Tuesday, December 08 at 06:16 AM',
  timelineCompletionTitle: "Your transfer's complete",
  timelineCompletionDetail: 'We sent 873 EUR to ABDEL RODRIGUEZ MARQUEZ.',
  recipientBankDetails: {
    bankDetailsHeadingName: 'Abdel Rodriguez Marquez',
    accountHolderName: 'Abdel Rodriguez Marquez',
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
  if (txId === carolinChristinaSchuberthImportTransfer.id) {
    return carolinChristinaSchuberthImportTransfer
  }
  if (txId === rolfSchneiderImportTransfer.id) {
    return rolfSchneiderImportTransfer
  }
  if (txId === abdelRodriguezMarquezImportTransfer.id) {
    return abdelRodriguezMarquezImportTransfer
  }
  return null
}
