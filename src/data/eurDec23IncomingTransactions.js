/**
 * Simulated EUR incoming rows for Wednesday, December 23.
 *
 * Names follow the generated statement-row genre (FIRST LAST, all caps).
 * Display only — not posted to the statement closing ledger.
 * No confirmation PDFs. No invented clocks.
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
