/**
 * Interactive EUR transfer for AccountBalanceEURScreen — from 3931__2_.pdf.
 *
 * Sender (Your details / Paid out from): Umer Draz Afzal
 * Recipient: Rolf Schneider
 * Amount: −3,931 EUR
 *
 * Source stamps (PDF):
 *   created  December 14, 2026 03:42:58 BST
 *   funded   December 14, 2026 03:48:25 BST
 *   paid out December 14, 2026 (date only on PDF)
 *
 * UI timeline display clocks: 03:42 → 03:44 → 03:46 → 03:48 AM
 *
 * Note: PDF prints BST in December (UK winter is normally GMT) — flagged.
 * Confirmation: public/confirmations/rolf-schneider-source.pdf
 *
 * Prior interactive import (873.pdf Abdel) kept below for list / deep-link restore.
 */

import { sampleAccountIdentity } from './sampleAccountIdentity.js'

const DATE_STR = '2026-12-14T03:42:58+00:00' // Monday, December 14, 2026
const DATE_LABEL = 'Monday, December 14'

// UI timeline clocks (12-hour AM) — same pattern as Abdel 873 import:
// 03:42 → 03:44 → 03:46 → 03:48 AM. Source PDF stamps remain on createdAtSource / fundedAtSource.
const TIMELINE_SETUP = `${DATE_LABEL} at 03:42 AM`
const TIMELINE_FUNDED = `${DATE_LABEL} at 03:44 AM`
const TIMELINE_PAYOUT = `${DATE_LABEL} at 03:46 AM`
const TIMELINE_COMPLETION = `${DATE_LABEL} at 03:48 AM`

/** Recipient — 3931__2_.pdf Sent to. */
const RECIPIENT_FULL = 'ROLF SCHNEIDER'
const RECIPIENT_COMPACT = 'ROLF SCHNEIDER'
const RECIPIENT_TITLE = 'Rolf Schneider'
/** Matches shared prototype identity — display sender only, not a ledger post. */
const SENDER_ACCOUNT_NAME = `${sampleAccountIdentity.fullName}'s`

/**
 * Outgoing −3,931 EUR interactive transfer from 3931__2_.pdf.
 * Clickable → TransferDetailsScreen01/02/03.
 */
export const eurInteractiveTestTransaction = {
  id: 'tx-import-rolf-schneider-3931',
  type: 'transfer',
  isInteractiveTest: true,
  isDemo: true,
  isSimulated: false,
  isTimelineUiTest: false,
  unverifiedImport: true,
  importKey: 'import-3931-umer-rolf-3931',
  // Not part of statement import or posted ledger.
  isStatementImport: false,
  title: RECIPIENT_FULL,
  displayName: RECIPIENT_FULL,
  fullRecipientName: RECIPIENT_FULL,
  compactRecipientName: RECIPIENT_COMPACT,
  listDisplayName: RECIPIENT_FULL,
  titleColor: '#F3F5F1',
  amount: '-3,931 EUR',
  amountColor: '#F3F5F1',
  listIconKey: 'up',
  dateGroup: DATE_LABEL,
  date: DATE_LABEL,
  dateStr: DATE_STR,
  currency: 'EUR',
  sourceOrder: 0,
  signedAmountMajor: -3931,
  // Verified financial source stamps (PDF).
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
  recipientReceivedLabel: `${RECIPIENT_FULL} received`,
  senderAccountName: SENDER_ACCOUNT_NAME,
  timelineTimestamp: TIMELINE_SETUP,
  timelineSetupTimestamp: TIMELINE_SETUP,
  timelineFundedTimestamp: TIMELINE_FUNDED,
  timelinePayoutTimestamp: TIMELINE_PAYOUT,
  timelineCompletionTimestamp: TIMELINE_COMPLETION,
  timelineCompletionTitle: "Your transfer's complete",
  timelineCompletionDetail: `We sent 3,931 EUR to ${RECIPIENT_FULL}.`,
  recipientBankDetails: {
    bankDetailsHeadingName: RECIPIENT_TITLE,
    accountHolderName: RECIPIENT_TITLE,
    swiftBic: 'INGDDEFFXXX',
    // PDF print: DE41 5001 0517 5442 628426 → standard 4-char groups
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
  sourceOrder: 1,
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
  if (txId === abdelRodriguezMarquezImportTransfer.id) {
    return abdelRodriguezMarquezImportTransfer
  }
  return null
}
