/**
 * Interactive EUR transfers for AccountBalanceEURScreen.
 *
 * Latest: Anaceta Alparaque → KATERYNA PISHCHIK, −950 EUR, 29 Dec 14:08.
 * Prior: Zahoor Ahmed → ALTANKHUYAG BAYARSAIKHAN, −965 EUR, 28 Dec 13:35:58.
 * Prior: Uwe Reiner → KONSTANTIN ILIOPOL, −1,000 EUR, 26 Dec 15:57:50.
 * Prior: Zain Ul Abideen → TINA BOZNIK, −2,146 EUR, 26 Dec 04:35:58.
 * Prior: Umer Draz Afzal → TOBIAS TRAGEISER, −1,819 EUR, 26 Dec 01:10:58.
 * Prior: Umer Draz Afzal → ROMAN SUSLIKOV, −874 EUR, 24 Dec 04:35:58.
 * Prior: Umer Draz Afzal → MATEJ SANDTNER, −1,000 EUR, 23 Dec 8:30 PM.
 * Prior: Isfried Knoller → MOHAMED KHECHAB, −981 EUR, 14:18:03.
 * Prior: Rascol Michel → Dier Karimov (380 / 447 / 450).
 * Confirmation: public/confirmations/altankhuyag-bayarsaikhan-source.pdf
 * No confirmation PDF for Konstantin, Matej, or Mohamed.
 *
 * Prior imports (Adam 1493, Carolin 4476, Rolf 3931, Abdel 873) kept below.
 */

import { sampleAccountIdentity, authorizedReceivingEurAccount } from './sampleAccountIdentity.js'

const DATE_LABEL = 'Tuesday, December 22'
const RECIPIENT_FULL = 'DIER KARIMOV'
const RECIPIENT_TITLE = 'Dier Karimov'
const HISTORICAL_RASCOL_SENDER = "RASCOL MICHEL's"
const HISTORICAL_UMER_SENDER = "Umer Draz Afzal's"
const HISTORICAL_RASCOL_IBAN = 'BE58 9030 1461 6019'
const HISTORICAL_RASCOL_BIC = 'TRWIBEB1XXX'

/** Display-only placeholder BIC — not a verified Erste Bank routing code. */
const DIER_KARIMOV_PLACEHOLDER_BIC = 'BOEEAT74XXX'

function buildDierKarimovTransfer({
  id,
  amountMajor,
  startClock,
  endClock,
  startIso,
  sourceOrder,
  isInteractiveTest,
  transactionNumber,
}) {
  const amountLabel = `-${amountMajor} EUR`
  const setup = `${DATE_LABEL} at ${startClock}`
  const complete = `${DATE_LABEL} at ${endClock}`
  return {
    id,
    type: 'transfer',
    isInteractiveTest,
    isDemo: true,
    isSimulated: true,
    isTimelineUiTest: false,
    unverifiedImport: true,
    isStatementImport: false,
    title: RECIPIENT_FULL,
    displayName: RECIPIENT_FULL,
    fullRecipientName: RECIPIENT_FULL,
    compactRecipientName: RECIPIENT_FULL,
    listDisplayName: RECIPIENT_FULL,
    titleColor: '#F3F5F1',
    amount: amountLabel,
    amountColor: '#F3F5F1',
    listIconKey: 'up',
    dateGroup: DATE_LABEL,
    date: DATE_LABEL,
    dateStr: startIso,
    currency: 'EUR',
    sourceOrder,
    signedAmountMajor: -amountMajor,
    createdAtSource: `December 22, 2026 ${startClock}`,
    fundedAtSource: `December 22, 2026 ${endClock}`,
    paidOutAtSource: 'December 22, 2026',
    transactionNumber,
    pdfTransferReferencePrinted: transactionNumber,
    bankingPartnerReference: undefined,
    recipientReceivedLabel: `${RECIPIENT_FULL} received`,
    senderAccountName: HISTORICAL_RASCOL_SENDER,
    // Only the user-provided start/end clocks — no invented intermediate times.
    timelineTimestamp: setup,
    timelineSetupTimestamp: setup,
    timelineFundedTimestamp: setup,
    timelinePayoutTimestamp: complete,
    timelineCompletionTimestamp: complete,
    timelineCompletionTitle: "Your transfer's complete",
    timelineCompletionDetail: `We sent ${amountMajor} EUR to ${RECIPIENT_FULL}.`,
    recipientBankDetails: {
      bankDetailsHeadingName: RECIPIENT_TITLE,
      accountHolderName: RECIPIENT_TITLE,
      swiftBic: DIER_KARIMOV_PLACEHOLDER_BIC,
      iban: 'AT75 2011 1847 5415 9900',
      bankNameLines: ['ERSTE BANK (Austria)'],
    },
    senderSideBankDetails: {
      iban: HISTORICAL_RASCOL_IBAN,
      swiftBic: HISTORICAL_RASCOL_BIC,
      accountHolderPrinted: 'RASCOL MICHEL',
      accountNumber: '09015616019',
      note: 'Sender account no. 09015616019; IBAN last 6 digits replaced only',
    },
  }
}

const MOHAMED_DATE_LABEL = 'Tuesday, December 22'
const MOHAMED_SETUP_STAMP = `${MOHAMED_DATE_LABEL} at 2:18 PM`
const MOHAMED_FUNDED_STAMP = `${MOHAMED_DATE_LABEL} at 2:19 PM`
const MOHAMED_PAYOUT_STAMP = `${MOHAMED_DATE_LABEL} at 2:19 PM`
const MOHAMED_COMPLETE_STAMP = `${MOHAMED_DATE_LABEL} at 2:20 PM`

const MATEJ_DATE_LABEL = 'Wednesday, December 23'
const MATEJ_SETUP_STAMP = `${MATEJ_DATE_LABEL} at 8:30 PM`
const MATEJ_FUNDED_STAMP = `${MATEJ_DATE_LABEL} at 8:32 PM`
const MATEJ_PAYOUT_STAMP = `${MATEJ_DATE_LABEL} at 8:34 PM`
const MATEJ_COMPLETE_STAMP = `${MATEJ_DATE_LABEL} at 8:36 PM`

const ROMAN_DATE_LABEL = 'Thursday, December 24'
const ROMAN_SETUP_STAMP = `${ROMAN_DATE_LABEL} at 04:35 AM`
const ROMAN_FUNDED_STAMP = `${ROMAN_DATE_LABEL} at 04:37 AM`
const ROMAN_PAYOUT_STAMP = `${ROMAN_DATE_LABEL} at 04:39 AM`
const ROMAN_COMPLETE_STAMP = `${ROMAN_DATE_LABEL} at 04:41 AM`

const TOBIAS_DATE_LABEL = 'Saturday, December 26'
const TOBIAS_SETUP_STAMP = `${TOBIAS_DATE_LABEL} at 01:10 AM`
const TOBIAS_FUNDED_STAMP = `${TOBIAS_DATE_LABEL} at 01:12 AM`
const TOBIAS_PAYOUT_STAMP = `${TOBIAS_DATE_LABEL} at 01:14 AM`
const TOBIAS_COMPLETE_STAMP = `${TOBIAS_DATE_LABEL} at 01:16 AM`

const TINA_DATE_LABEL = 'Saturday, December 26'
const TINA_SETUP_STAMP = `${TINA_DATE_LABEL} at 04:35 AM`
const TINA_FUNDED_STAMP = `${TINA_DATE_LABEL} at 04:37 AM`
const TINA_PAYOUT_STAMP = `${TINA_DATE_LABEL} at 04:39 AM`
const TINA_COMPLETE_STAMP = `${TINA_DATE_LABEL} at 04:41 AM`

const KONSTANTIN_DATE_LABEL = 'Saturday, December 26'
const KONSTANTIN_SETUP_STAMP = `${KONSTANTIN_DATE_LABEL} at 3:57 PM`
const KONSTANTIN_FUNDED_STAMP = `${KONSTANTIN_DATE_LABEL} at 3:58 PM`
const KONSTANTIN_PAYOUT_STAMP = `${KONSTANTIN_DATE_LABEL} at 3:58 PM`
const KONSTANTIN_COMPLETE_STAMP = `${KONSTANTIN_DATE_LABEL} at 3:59 PM`

const ALTANKHUYAG_DATE_LABEL = 'Monday, December 28'
const ALTANKHUYAG_SETUP_STAMP = `${ALTANKHUYAG_DATE_LABEL} at 1:35 PM`
const ALTANKHUYAG_FUNDED_STAMP = `${ALTANKHUYAG_DATE_LABEL} at 1:37 PM`
const ALTANKHUYAG_PAYOUT_STAMP = `${ALTANKHUYAG_DATE_LABEL} at 1:39 PM`
const ALTANKHUYAG_COMPLETE_STAMP = `${ALTANKHUYAG_DATE_LABEL} at 1:41 PM`

const KATERYNA_DATE_LABEL = 'Tuesday, December 29'
const KATERYNA_SETUP_STAMP = `${KATERYNA_DATE_LABEL} at 2:08 PM`
const KATERYNA_COMPLETE_STAMP = `${KATERYNA_DATE_LABEL} at 2:14 PM`

/**
 * Latest 29/12 outgoing — −950 EUR to KATERYNA PISHCHIK.
 * Source clocks: transaction 14:08, receipt generation 14:14:09 CET.
 * UI timeline uses only those provided clocks: 2:08 → 2:08 → 2:14 → 2:14 PM.
 * No confirmation PDF was provided.
 * Transfer number and sender BIC are display-only random placeholders.
 */
export const eurInteractiveTestTransaction = {
  id: 'tx-anaceta-kateryna-pishchik-950',
  type: 'transfer',
  isInteractiveTest: true,
  isDemo: true,
  isSimulated: true,
  isTimelineUiTest: false,
  unverifiedImport: true,
  isStatementImport: false,
  title: 'KATERYNA PISHCHIK',
  displayName: 'KATERYNA PISHCHIK',
  fullRecipientName: 'KATERYNA PISHCHIK',
  compactRecipientName: 'KATERYNA PISHCHIK',
  listDisplayName: 'KATERYNA PISHCHIK',
  titleColor: '#F3F5F1',
  amount: '-950 EUR',
  amountColor: '#F3F5F1',
  listIconKey: 'up',
  dateGroup: KATERYNA_DATE_LABEL,
  date: KATERYNA_DATE_LABEL,
  dateStr: '2026-12-29T14:08:00+01:00',
  currency: 'EUR',
  sourceOrder: 0,
  signedAmountMajor: -950,
  transactionNumber: '#2475810548',
  pdfTransferReferencePrinted: '#2475810548',
  createdAtSource: 'December 29, 2026 14:08',
  fundedAtSource: 'December 29, 2026 14:08',
  paidOutAtSource: 'December 29, 2026',
  bookingDateSource: 'December 29, 2026',
  receiptGeneratedAtSource: 'December 29, 2026 14:14:09 CET',
  transferTypeSource: 'Instant Bank Transfer (Echtzeit-Überweisung)',
  paymentReference: 'DATUM 29.12.2026, 14.08 UHR',
  feesLabel: '0.00 EUR',
  recipientReceivedLabel: 'KATERYNA PISHCHIK received',
  senderAccountName: `${sampleAccountIdentity.fullName}'s`,
  timelineTimestamp: KATERYNA_SETUP_STAMP,
  timelineSetupTimestamp: KATERYNA_SETUP_STAMP,
  timelineFundedTimestamp: KATERYNA_SETUP_STAMP,
  timelinePayoutTimestamp: KATERYNA_COMPLETE_STAMP,
  timelineCompletionTimestamp: KATERYNA_COMPLETE_STAMP,
  timelineCompletionTitle: "Your transfer's complete",
  timelineCompletionDetail: 'We sent 950 EUR to KATERYNA PISHCHIK.',
  recipientBankDetails: {
    bankDetailsHeadingName: 'Kateryna Pishchik',
    accountHolderName: 'Kateryna Pishchik',
    swiftBic: 'NTSBDEB1XXX',
    iban: 'DE51 1001 1001 2392 3631 49',
    bankNameLines: [
      'VOLTAIRESTRASSE 8, BERLIN, GERMANY',
      'N26 BANK SE',
    ],
  },
  senderSideBankDetails: {
    iban: authorizedReceivingEurAccount.ibanDisplay,
    swiftBic: authorizedReceivingEurAccount.swiftBic,
    accountHolderPrinted: sampleAccountIdentity.fullName,
    bankName: 'Sparkasse',
    accountType: 'Giro Classic',
    note: 'Sender BANK DETAILS from 29/12/2026 sender details; BIC is a display-only random placeholder',
  },
}

/**
 * Prior 28/12 outgoing — −965 EUR to ALTANKHUYAG BAYARSAIKHAN.
 * Source clocks: created 13:35:58 BST, funded 13:41:25 BST.
 * UI timeline: 1:35 → 1:37 → 1:39 → 1:41 PM.
 * Confirmation: public/confirmations/altankhuyag-bayarsaikhan-source.pdf
 * Printed transfer #2475856935 is the same number already used by ROMAN SUSLIKOV.
 */
export const altankhuyagBayarsaikhan965Transfer = {
  id: 'tx-import-altankhuyag-bayarsaikhan-965',
  type: 'transfer',
  isInteractiveTest: false,
  isDemo: true,
  isSimulated: false,
  isTimelineUiTest: false,
  unverifiedImport: true,
  importKey: 'import-2812-zahoor-altankhuyag-965',
  isStatementImport: false,
  title: 'ALTANKHUYAG BAYARSAIKHAN',
  displayName: 'ALTANKHUYAG BAYARSAIKHAN',
  fullRecipientName: 'ALTANKHUYAG BAYARSAIKHAN',
  compactRecipientName: 'ALTANKHUYAG BAYARSAIKHAN',
  listDisplayName: 'ALTANKHUYAG BAYARSAIKHAN',
  titleColor: '#F3F5F1',
  amount: '-965 EUR',
  amountColor: '#F3F5F1',
  listIconKey: 'up',
  dateGroup: ALTANKHUYAG_DATE_LABEL,
  date: ALTANKHUYAG_DATE_LABEL,
  dateStr: '2026-12-28T13:35:58+00:00',
  currency: 'EUR',
  sourceOrder: 0,
  signedAmountMajor: -965,
  createdAtSource: 'December 28, 2026 13:35:58 BST',
  fundedAtSource: 'December 28, 2026 13:41:25 BST',
  paidOutAtSource: 'December 28, 2026',
  decemberBstDiscrepancy: true,
  transactionNumber: '#2475856935',
  pdfTransferReferencePrinted: '#2475856935',
  bankingPartnerReference: 'GW26100723803737',
  membershipNumberPrinted: 'P101684505',
  paymentReference: 'Zahoor Ahmed',
  feesLabel: '0.00 EUR',
  recipientReceivedLabel: 'ALTANKHUYAG BAYARSAIKHAN received',
  senderAccountName: "Zahoor Ahmed's",
  timelineTimestamp: ALTANKHUYAG_SETUP_STAMP,
  timelineSetupTimestamp: ALTANKHUYAG_SETUP_STAMP,
  timelineFundedTimestamp: ALTANKHUYAG_FUNDED_STAMP,
  timelinePayoutTimestamp: ALTANKHUYAG_PAYOUT_STAMP,
  timelineCompletionTimestamp: ALTANKHUYAG_COMPLETE_STAMP,
  timelineCompletionTitle: "Your transfer's complete",
  timelineCompletionDetail: 'We sent 965 EUR to ALTANKHUYAG BAYARSAIKHAN.',
  recipientBankDetails: {
    bankDetailsHeadingName: 'Altankhuyag Bayarsaikhan',
    accountHolderName: 'Altankhuyag Bayarsaikhan',
    swiftBic: 'CSDBDE71XXX',
    iban: 'DE70 7603 0080 0260 0959 03',
    bankNameLines: ['BNP PARIBAS S.A.'],
  },
  senderSideBankDetails: {
    iban: 'BE58 9030 1491 1979',
    swiftBic: 'TRWIBEB1XXX',
    accountHolderPrinted: 'Zahoor Ahmed',
    note: 'Paid-out-from identifiers from 28/12/2026 confirmation',
  },
}

/**
 * Prior 26/12 outgoing — −1,000 EUR to KONSTANTIN ILIOPOL at 15:57:50.
 * Instant transfer timeline: 3:57 → 3:58 → 3:58 → 3:59 PM.
 * Recipient BIC NTSBDEB1XXX supplied after the first add.
 * Transfer number is a display-only 10-digit placeholder matching prior transfers.
 */
export const konstantinIliopol1000Transfer = {
  id: 'tx-uwe-konstantin-iliopol-1000',
  type: 'transfer',
  isInteractiveTest: false,
  isDemo: true,
  isSimulated: true,
  isTimelineUiTest: false,
  unverifiedImport: true,
  isStatementImport: false,
  title: 'KONSTANTIN ILIOPOL',
  displayName: 'KONSTANTIN ILIOPOL',
  fullRecipientName: 'KONSTANTIN ILIOPOL',
  compactRecipientName: 'KONSTANTIN ILIOPOL',
  listDisplayName: 'KONSTANTIN ILIOPOL',
  titleColor: '#F3F5F1',
  amount: '-1,000 EUR',
  amountColor: '#F3F5F1',
  listIconKey: 'up',
  dateGroup: KONSTANTIN_DATE_LABEL,
  date: KONSTANTIN_DATE_LABEL,
  dateStr: '2026-12-26T15:57:50+00:00',
  currency: 'EUR',
  sourceOrder: 0,
  signedAmountMajor: -1000,
  createdAtSource: 'December 26, 2026 15:57:50',
  fundedAtSource: 'December 26, 2026 15:57:50',
  paidOutAtSource: 'December 26, 2026',
  transactionNumber: '#2475863814',
  pdfTransferReferencePrinted: '#2475863814',
  bankingPartnerReference: undefined,
  paymentReference: undefined,
  feesLabel: '0.00 EUR',
  recipientReceivedLabel: 'KONSTANTIN ILIOPOL received',
  senderAccountName: "Uwe Reiner's",
  timelineTimestamp: KONSTANTIN_SETUP_STAMP,
  timelineSetupTimestamp: KONSTANTIN_SETUP_STAMP,
  timelineFundedTimestamp: KONSTANTIN_FUNDED_STAMP,
  timelinePayoutTimestamp: KONSTANTIN_PAYOUT_STAMP,
  timelineCompletionTimestamp: KONSTANTIN_COMPLETE_STAMP,
  timelineCompletionTitle: "Your transfer's complete",
  timelineCompletionDetail: 'We sent 1,000 EUR to KONSTANTIN ILIOPOL.',
  recipientBankDetails: {
    bankDetailsHeadingName: 'Konstantin Iliopol',
    accountHolderName: 'Konstantin Iliopol',
    swiftBic: 'NTSBDEB1XXX',
    iban: 'DE08 1001 1001 2830 1387 94',
    bankNameLines: [
      'N26 BANK SE',
      'VOLTAIRESTRASSE 8, BERLIN, GERMANY',
    ],
  },
  senderSideBankDetails: {
    iban: 'DE23 1209 6597 0006 1308 19',
    swiftBic: 'GENODEF1S10',
    accountHolderPrinted: 'Uwe Reiner',
    note: 'Sender BANK DETAILS from 26/12/2026 Uwe Reiner details',
  },
}

/**
 * Prior 26/12 outgoing — −2,146 EUR to TINA BOZNIK.
 * Source clocks: created 04:35:58 BST, funded 04:41:25 BST.
 * UI timeline: 04:35 → 04:37 → 04:39 → 04:41 AM.
 * No confirmation PDF attached (screenshot source only).
 */
export const tinaBoznik2146Transfer = {
  id: 'tx-import-tina-boznik-2146',
  type: 'transfer',
  isInteractiveTest: false,
  isDemo: true,
  isSimulated: false,
  isTimelineUiTest: false,
  unverifiedImport: true,
  importKey: 'import-2612-zain-tina-2146',
  isStatementImport: false,
  title: 'TINA BOZNIK',
  displayName: 'TINA BOZNIK',
  fullRecipientName: 'TINA BOZNIK',
  compactRecipientName: 'TINA BOZNIK',
  listDisplayName: 'TINA BOZNIK',
  titleColor: '#F3F5F1',
  amount: '-2,146 EUR',
  amountColor: '#F3F5F1',
  listIconKey: 'up',
  dateGroup: TINA_DATE_LABEL,
  date: TINA_DATE_LABEL,
  dateStr: '2026-12-26T04:35:58+00:00',
  currency: 'EUR',
  sourceOrder: 0,
  signedAmountMajor: -2146,
  createdAtSource: 'December 26, 2026 04:35:58 BST',
  fundedAtSource: 'December 26, 2026 04:41:25 BST',
  paidOutAtSource: 'December 26, 2026',
  decemberBstDiscrepancy: true,
  transactionNumber: '#2475855237',
  pdfTransferReferencePrinted: '#2475855237',
  bankingPartnerReference: 'GW26100723803737',
  membershipNumberPrinted: 'P101684505',
  paymentReference: 'Zain Ul Abideen',
  feesLabel: '0.00 EUR',
  recipientReceivedLabel: 'TINA BOZNIK received',
  senderAccountName: "Zain Ul Abideen's",
  timelineTimestamp: TINA_SETUP_STAMP,
  timelineSetupTimestamp: TINA_SETUP_STAMP,
  timelineFundedTimestamp: TINA_FUNDED_STAMP,
  timelinePayoutTimestamp: TINA_PAYOUT_STAMP,
  timelineCompletionTimestamp: TINA_COMPLETE_STAMP,
  timelineCompletionTitle: "Your transfer's complete",
  timelineCompletionDetail: 'We sent 2,146 EUR to TINA BOZNIK.',
  recipientBankDetails: {
    bankDetailsHeadingName: 'Tina Boznik',
    accountHolderName: 'Tina Boznik',
    swiftBic: 'RZSTAT2G210',
    iban: 'AT03 3621 0000 0605 3110',
    bankNameLines: ['Raiffeisenbank'],
  },
  senderSideBankDetails: {
    iban: 'BE58 9030 1491 1979',
    swiftBic: 'TRWIBEB1XXX',
    accountHolderPrinted: 'Zain ul Abideen',
    note: 'Paid-out-from identifiers from 26/12/2026 confirmation — confirmation prints Zain ul Abideen on this block',
  },
}

/**
 * Prior 26/12 outgoing — −1,819 EUR to TOBIAS TRAGEISER.
 * Source clocks: created 01:10:58 BST, funded 01:16:25 BST.
 * UI timeline: 01:10 → 01:12 → 01:14 → 01:16 AM.
 * Confirmation: public/confirmations/tobias-trageiser-source.pdf
 */
export const tobiasTrageiser1819Transfer = {
  id: 'tx-import-tobias-trageiser-1819',
  type: 'transfer',
  isInteractiveTest: false,
  isDemo: true,
  isSimulated: false,
  isTimelineUiTest: false,
  unverifiedImport: true,
  importKey: 'import-1819-umer-tobias-1819',
  isStatementImport: false,
  title: 'TOBIAS TRAGEISER',
  displayName: 'TOBIAS TRAGEISER',
  fullRecipientName: 'TOBIAS TRAGEISER',
  compactRecipientName: 'TOBIAS TRAGEISER',
  listDisplayName: 'TOBIAS TRAGEISER',
  titleColor: '#F3F5F1',
  amount: '-1,819 EUR',
  amountColor: '#F3F5F1',
  listIconKey: 'up',
  dateGroup: TOBIAS_DATE_LABEL,
  date: TOBIAS_DATE_LABEL,
  dateStr: '2026-12-26T01:10:58+00:00',
  currency: 'EUR',
  sourceOrder: 0,
  signedAmountMajor: -1819,
  createdAtSource: 'December 26, 2026 01:10:58 BST',
  fundedAtSource: 'December 26, 2026 01:16:25 BST',
  paidOutAtSource: 'December 26, 2026',
  decemberBstDiscrepancy: true,
  transactionNumber: '#2475854637',
  pdfTransferReferencePrinted: '#2475854637',
  bankingPartnerReference: 'GW26100723803737',
  membershipNumberPrinted: 'P101684505',
  paymentReference: 'UMER DRAZ AFZAL',
  feesLabel: '0.00 EUR',
  recipientReceivedLabel: 'TOBIAS TRAGEISER received',
  senderAccountName: HISTORICAL_UMER_SENDER,
  timelineTimestamp: TOBIAS_SETUP_STAMP,
  timelineSetupTimestamp: TOBIAS_SETUP_STAMP,
  timelineFundedTimestamp: TOBIAS_FUNDED_STAMP,
  timelinePayoutTimestamp: TOBIAS_PAYOUT_STAMP,
  timelineCompletionTimestamp: TOBIAS_COMPLETE_STAMP,
  timelineCompletionTitle: "Your transfer's complete",
  timelineCompletionDetail: 'We sent 1,819 EUR to TOBIAS TRAGEISER.',
  recipientBankDetails: {
    bankDetailsHeadingName: 'Tobias Trageiser',
    accountHolderName: 'Tobias Trageiser',
    swiftBic: 'BYLADEM1001',
    iban: 'DE46 1203 0000 1201 0774 58',
    bankNameLines: ['Deutsche Kreditbank Berlin'],
  },
  senderSideBankDetails: {
    iban: 'BE58 9030 1491 1979',
    swiftBic: 'TRWIBEB1XXX',
    accountHolderPrinted: 'Umar Draz Afzal',
    note: 'Paid-out-from identifiers from 1819.pdf — PDF prints Umar on this block',
  },
}

/**
 * Prior 24/12 outgoing — −874 EUR to ROMAN SUSLIKOV.
 * Source clocks: created 04:35:58 BST, funded 04:41:25 BST.
 * UI timeline: 04:35 → 04:37 → 04:39 → 04:41 AM.
 * No confirmation PDF attached (screenshot source only).
 */
export const romanSuslikov874Transfer = {
  id: 'tx-import-roman-suslikov-874',
  type: 'transfer',
  isInteractiveTest: false,
  isDemo: true,
  isSimulated: false,
  isTimelineUiTest: false,
  unverifiedImport: true,
  importKey: 'import-2412-umer-roman-874',
  isStatementImport: false,
  title: 'ROMAN SUSLIKOV',
  displayName: 'ROMAN SUSLIKOV',
  fullRecipientName: 'ROMAN SUSLIKOV',
  compactRecipientName: 'ROMAN SUSLIKOV',
  listDisplayName: 'ROMAN SUSLIKOV',
  titleColor: '#F3F5F1',
  amount: '-874 EUR',
  amountColor: '#F3F5F1',
  listIconKey: 'up',
  dateGroup: ROMAN_DATE_LABEL,
  date: ROMAN_DATE_LABEL,
  dateStr: '2026-12-24T04:35:58+00:00',
  currency: 'EUR',
  sourceOrder: 0,
  signedAmountMajor: -874,
  createdAtSource: 'December 24, 2026 04:35:58 BST',
  fundedAtSource: 'December 24, 2026 04:41:25 BST',
  paidOutAtSource: 'December 24, 2026',
  decemberBstDiscrepancy: true,
  transactionNumber: '#2475856935',
  pdfTransferReferencePrinted: '#2475856935',
  bankingPartnerReference: 'GW26100723803737',
  membershipNumberPrinted: 'P101684505',
  paymentReference: 'UMER DRAZ AFZAL',
  feesLabel: '0.00 EUR',
  recipientReceivedLabel: 'ROMAN SUSLIKOV received',
  senderAccountName: HISTORICAL_UMER_SENDER,
  timelineTimestamp: ROMAN_SETUP_STAMP,
  timelineSetupTimestamp: ROMAN_SETUP_STAMP,
  timelineFundedTimestamp: ROMAN_FUNDED_STAMP,
  timelinePayoutTimestamp: ROMAN_PAYOUT_STAMP,
  timelineCompletionTimestamp: ROMAN_COMPLETE_STAMP,
  timelineCompletionTitle: "Your transfer's complete",
  timelineCompletionDetail: 'We sent 874 EUR to ROMAN SUSLIKOV.',
  recipientBankDetails: {
    bankDetailsHeadingName: 'Roman Suslikov',
    accountHolderName: 'Roman Suslikov',
    swiftBic: 'BBVAESMMXXX',
    iban: 'ES56 0182 5319 7402 0820 2581',
    bankNameLines: ['BANCO BILBAO VIZCAYA ARGENTARIA'],
  },
  senderSideBankDetails: {
    iban: 'BE58 9030 1491 1979',
    swiftBic: 'TRWIBEB1XXX',
    accountHolderPrinted: 'Umar Draz Afzal',
    note: 'Paid-out-from identifiers from 24/12/2026 confirmation — confirmation prints Umar on this block',
  },
}

/**
 * Prior 23/12 outgoing — −1,000 EUR to MATEJ SANDTNER at 8:30 PM.
 * Sender on this row: Umer Draz Afzal.
 * Recipient IBAN provided; bank / BIC / transfer number are display placeholders.
 */
export const matejSandtner1000Transfer = {
  id: 'tx-umer-matej-sandtner-1000',
  type: 'transfer',
  isInteractiveTest: false,
  isDemo: true,
  isSimulated: true,
  isTimelineUiTest: false,
  unverifiedImport: true,
  isStatementImport: false,
  title: 'MATEJ SANDTNER',
  displayName: 'MATEJ SANDTNER',
  fullRecipientName: 'MATEJ SANDTNER',
  compactRecipientName: 'MATEJ SANDTNER',
  listDisplayName: 'MATEJ SANDTNER',
  titleColor: '#F3F5F1',
  amount: '-1,000 EUR',
  amountColor: '#F3F5F1',
  listIconKey: 'up',
  dateGroup: MATEJ_DATE_LABEL,
  date: MATEJ_DATE_LABEL,
  dateStr: '2026-12-23T20:30:00+00:00',
  currency: 'EUR',
  sourceOrder: 0,
  signedAmountMajor: -1000,
  createdAtSource: 'December 23, 2026 8:30 PM',
  fundedAtSource: 'December 23, 2026 8:32 PM',
  paidOutAtSource: 'December 23, 2026',
  transactionNumber: '#2475893041',
  pdfTransferReferencePrinted: '#2475893041',
  bankingPartnerReference: undefined,
  paymentReference: 'UMER DRAZ AFZAL',
  feesLabel: '0.00 EUR',
  recipientReceivedLabel: 'MATEJ SANDTNER received',
  senderAccountName: "Umer Draz Afzal's",
  timelineTimestamp: MATEJ_SETUP_STAMP,
  timelineSetupTimestamp: MATEJ_SETUP_STAMP,
  timelineFundedTimestamp: MATEJ_FUNDED_STAMP,
  timelinePayoutTimestamp: MATEJ_PAYOUT_STAMP,
  timelineCompletionTimestamp: MATEJ_COMPLETE_STAMP,
  timelineCompletionTitle: "Your transfer's complete",
  timelineCompletionDetail: 'We sent 1,000 EUR to MATEJ SANDTNER.',
  recipientBankDetails: {
    bankDetailsHeadingName: 'Matej Sandtner',
    accountHolderName: 'Matej Sandtner',
    // Display-only placeholder BIC matching SK bank code 0900.
    swiftBic: 'GIBASKBX',
    iban: 'SK33 0900 0000 0001 8203 9212',
    bankNameLines: [
      'SLOVENSKA SPORITELNA, A.S.',
      'TOMASIKOVA 48, BRATISLAVA, SLOVAKIA',
    ],
  },
  senderSideBankDetails: {
    accountHolderPrinted: 'Umer Draz Afzal',
    note: 'Sender name provided for this outgoing row only',
  },
}

/**
 * Prior 22/12 payment — −981 EUR to MOHAMED KHECHAB at 14:18:03.
 * Timeline clocks: 2:18 → 2:19 → 2:19 → 2:20 PM.
 */
export const mohamedKhechab981Transfer = {
  id: 'tx-isfried-mohamed-khechab-981',
  type: 'transfer',
  isInteractiveTest: false,
  isDemo: true,
  isSimulated: true,
  isTimelineUiTest: false,
  unverifiedImport: true,
  isStatementImport: false,
  title: 'MOHAMED KHECHAB',
  displayName: 'MOHAMED KHECHAB',
  fullRecipientName: 'MOHAMED KHECHAB',
  compactRecipientName: 'MOHAMED KHECHAB',
  listDisplayName: 'MOHAMED KHECHAB',
  titleColor: '#F3F5F1',
  amount: '-981 EUR',
  amountColor: '#F3F5F1',
  listIconKey: 'up',
  dateGroup: MOHAMED_DATE_LABEL,
  date: MOHAMED_DATE_LABEL,
  dateStr: '2026-12-22T14:18:03+00:00',
  currency: 'EUR',
  sourceOrder: 0,
  signedAmountMajor: -981,
  createdAtSource: 'December 22, 2026 14:18:03',
  fundedAtSource: 'December 22, 2026 14:18:03',
  paidOutAtSource: 'December 22, 2026',
  transactionNumber: '#2475815097',
  pdfTransferReferencePrinted: '#2475815097',
  bankingPartnerReference: undefined,
  paymentReference: undefined,
  feesLabel: '0.00 EUR',
  recipientReceivedLabel: 'MOHAMED KHECHAB received',
  senderAccountName: "Isfried Knoller's",
  timelineTimestamp: MOHAMED_SETUP_STAMP,
  timelineSetupTimestamp: MOHAMED_SETUP_STAMP,
  timelineFundedTimestamp: MOHAMED_FUNDED_STAMP,
  timelinePayoutTimestamp: MOHAMED_PAYOUT_STAMP,
  timelineCompletionTimestamp: MOHAMED_COMPLETE_STAMP,
  timelineCompletionTitle: "Your transfer's complete",
  timelineCompletionDetail: 'We sent 981 EUR to MOHAMED KHECHAB.',
  recipientBankDetails: {
    bankDetailsHeadingName: 'Mohamed Khechab',
    accountHolderName: 'Mohamed Khechab',
    // Display-only placeholder BIC — not a verified ClearBank routing code.
    swiftBic: 'NWFONL74XXX',
    iban: 'NL66 CLRB 0050 3857 01',
    bankNameLines: [
      'CLEARBANK EUROPE N.V.',
      'STADHOUDERSKADE 85, AMSTERDAM, NETHERLANDS',
    ],
  },
  senderSideBankDetails: {
    iban: 'DE75 2309 0142 0005 6980 14',
    swiftBic: 'GENODEF1HLU',
    accountHolderPrinted: 'Isfried Knoller',
    note: 'Sender BANK DETAILS from 22/12/2026 confirmation',
  },
}

/** Prior 22/12 payment — €380, 11:10 to 11:19 AM. */
export const dierKarimov380Transfer = buildDierKarimovTransfer({
  id: 'tx-rascol-dier-karimov-380',
  amountMajor: 380,
  startClock: '11:10 AM',
  endClock: '11:19 AM',
  startIso: '2026-12-22T11:10:00+00:00',
  sourceOrder: 0,
  isInteractiveTest: false,
  transactionNumber: '#2475851621',
})

/** €447, 11:00 to 11:10 AM. */
export const dierKarimov447Transfer = buildDierKarimovTransfer({
  id: 'tx-rascol-dier-karimov-447',
  amountMajor: 447,
  startClock: '11:00 AM',
  endClock: '11:10 AM',
  startIso: '2026-12-22T11:00:00+00:00',
  sourceOrder: 0,
  isInteractiveTest: false,
  transactionNumber: '#2475853658',
})

/** €450, 10:58 to 11:00 AM. */
export const dierKarimov450Transfer = buildDierKarimovTransfer({
  id: 'tx-rascol-dier-karimov-450',
  amountMajor: 450,
  startClock: '10:58 AM',
  endClock: '11:00 AM',
  startIso: '2026-12-22T10:58:00+00:00',
  sourceOrder: 0,
  isInteractiveTest: false,
  transactionNumber: '#2475819293',
})

/** Prior 1493.pdf import — kept for EUR list / history / deep links. */
export const adamJanuszkaImportTransfer = {
  id: 'tx-import-adam-januszka-1493',
  type: 'transfer',
  isInteractiveTest: false,
  isDemo: true,
  isSimulated: false,
  isTimelineUiTest: false,
  unverifiedImport: true,
  importKey: 'import-1493-umer-adam-1493',
  isStatementImport: false,
  title: 'ADAM JANUSZKA',
  displayName: 'ADAM JANUSZKA',
  fullRecipientName: 'ADAM JANUSZKA',
  compactRecipientName: 'ADAM JANUSZKA',
  listDisplayName: 'ADAM JANUSZKA',
  titleColor: '#F3F5F1',
  amount: '-1,493 EUR',
  amountColor: '#F3F5F1',
  listIconKey: 'up',
  dateGroup: 'Monday, December 21',
  date: 'Monday, December 21',
  dateStr: '2026-12-21T10:58:00+00:00',
  currency: 'EUR',
  sourceOrder: 1,
  signedAmountMajor: -1493,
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
  recipientReceivedLabel: 'ADAM JANUSZKA received',
  senderAccountName: HISTORICAL_UMER_SENDER,
  timelineTimestamp: 'Monday, December 21 at 10:58 AM',
  timelineSetupTimestamp: 'Monday, December 21 at 10:58 AM',
  timelineFundedTimestamp: 'Monday, December 21 at 11:00 AM',
  timelinePayoutTimestamp: 'Monday, December 21 at 11:02 AM',
  timelineCompletionTimestamp: 'Monday, December 21 at 11:04 AM',
  timelineCompletionTitle: "Your transfer's complete",
  timelineCompletionDetail: 'We sent 1,493 EUR to ADAM JANUSZKA.',
  recipientBankDetails: {
    bankDetailsHeadingName: 'Adam Januszka',
    accountHolderName: 'Adam Januszka',
    swiftBic: 'BYLADEM1REG',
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
  senderAccountName: HISTORICAL_UMER_SENDER,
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
  senderAccountName: HISTORICAL_UMER_SENDER,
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
  senderAccountName: HISTORICAL_UMER_SENDER,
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
  if (txId === altankhuyagBayarsaikhan965Transfer.id) {
    return altankhuyagBayarsaikhan965Transfer
  }
  if (txId === konstantinIliopol1000Transfer.id) {
    return konstantinIliopol1000Transfer
  }
  if (txId === tinaBoznik2146Transfer.id) {
    return tinaBoznik2146Transfer
  }
  if (txId === tobiasTrageiser1819Transfer.id) {
    return tobiasTrageiser1819Transfer
  }
  if (txId === romanSuslikov874Transfer.id) {
    return romanSuslikov874Transfer
  }
  if (txId === matejSandtner1000Transfer.id) {
    return matejSandtner1000Transfer
  }
  if (txId === mohamedKhechab981Transfer.id) {
    return mohamedKhechab981Transfer
  }
  if (txId === dierKarimov380Transfer.id) {
    return dierKarimov380Transfer
  }
  if (txId === dierKarimov447Transfer.id) {
    return dierKarimov447Transfer
  }
  if (txId === dierKarimov450Transfer.id) {
    return dierKarimov450Transfer
  }
  if (txId === adamJanuszkaImportTransfer.id) {
    return adamJanuszkaImportTransfer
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
