/**
 * Simulated EUR incoming rows.
 *
 * Dec 23 names follow the generated statement-row genre (FIRST LAST, all caps).
 * Dec 28 +965 uses the same-day outgoing counterparty name.
 * Display only — not posted to the displayed EUR closing ledger.
 * No confirmation PDFs.
 */

const DATE_LABEL = 'Wednesday, December 23'
const DATE_STR = '2026-12-23T12:00:00Z'
const TITLE_COLOR = '#F3F5F1'
const IN_AMOUNT_COLOR = '#9FE870'

function buildIncomingTx({ id, name, amountMajor, sourceOrder }) {
  const amount = amountMajor >= 1000
    ? `+${amountMajor.toLocaleString('en-US')} EUR`
    : `+${amountMajor} EUR`
  return {
    id,
    type: 'incoming',
    isDemo: true,
    isSimulated: true,
    isStatementImport: false,
    title: name,
    displayName: name,
    listDisplayName: name,
    titleColor: TITLE_COLOR,
    amount,
    amountColor: IN_AMOUNT_COLOR,
    listIconKey: 'down',
    dateGroup: DATE_LABEL,
    date: DATE_LABEL,
    dateStr: DATE_STR,
    currency: 'EUR',
    sourceOrder,
    signedAmountMajor: amountMajor,
  }
}

export const eurDec23IncomingTransactions = [
  buildIncomingTx({
    id: 'tx-incoming-eur-20261223-100',
    name: 'OLIVER HAYES',
    amountMajor: 100,
    sourceOrder: 0,
  }),
  buildIncomingTx({
    id: 'tx-incoming-eur-20261223-200',
    name: 'NATHAN PRICE',
    amountMajor: 200,
    sourceOrder: 1,
  }),
  buildIncomingTx({
    id: 'tx-incoming-eur-20261223-580',
    name: 'CALLUM WALKER',
    amountMajor: 580,
    sourceOrder: 2,
  }),
]

/**
 * Simulated EUR incoming for Monday, December 28 at 2:24 PM.
 * Same 965 EUR amount as the Altankhuyag outgoing on that date.
 * Display only — not posted to the displayed EUR closing balance.
 */
export const eurDec28Incoming965Transaction = {
  id: 'tx-incoming-eur-20261228-965',
  type: 'incoming',
  isDemo: true,
  isSimulated: true,
  isStatementImport: false,
  opensTransferDetails: true,
  title: 'ALTANKHUYAG BAYARSAIKHAN',
  displayName: 'ALTANKHUYAG BAYARSAIKHAN',
  fullRecipientName: 'ALTANKHUYAG BAYARSAIKHAN',
  compactRecipientName: 'ALTANKHUYAG BAYARSAIKHAN',
  listDisplayName: 'ALTANKHUYAG BAYARSAIKHAN',
  titleColor: TITLE_COLOR,
  amount: '+965 EUR',
  amountColor: IN_AMOUNT_COLOR,
  listIconKey: 'down',
  dateGroup: 'Monday, December 28',
  date: 'Monday, December 28',
  dateStr: '2026-12-28T14:24:00Z',
  currency: 'EUR',
  sourceOrder: 0,
  signedAmountMajor: 965,
  feesLabel: '0.00 EUR',
  recipientReceivedLabel: 'Zahoor Ahmed received',
  timelineTimestamp: 'Monday, December 28 at 2:24 PM',
  timelineSetupTimestamp: 'Monday, December 28 at 2:24 PM',
  timelineCompletionTimestamp: 'Monday, December 28 at 2:24 PM',
  timelineCompletionTitle: "Your transfer's complete",
  timelineCompletionDetail: 'We added 965 EUR from ALTANKHUYAG BAYARSAIKHAN.',
  recipientBankDetails: {
    bankDetailsHeadingName: 'Altankhuyag Bayarsaikhan',
    accountHolderName: 'Altankhuyag Bayarsaikhan',
    swiftBic: 'CSDBDE71XXX',
    iban: 'DE70 7603 0080 0260 0959 03',
    bankNameLines: ['BNP PARIBAS S.A.'],
  },
}
