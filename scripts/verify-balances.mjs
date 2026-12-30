/**
 * Assert ledger balances stay mathematically consistent.
 * Run: node scripts/verify-balances.mjs
 */
import assert from 'node:assert/strict'
import {
  EUR_OPENING_MINOR,
  EUR_CREDITS_MINOR,
  EUR_DEBITS_MINOR,
  EUR_FEES_MINOR,
  GBP_OPENING_MINOR,
  STATEMENT_EUR_CLOSING_MINOR,
  DISPLAYED_EUR_CLOSING_MINOR,
  calculateEurClosingMinor,
  calculateGbpClosingMinor,
  calculateDisplayedEurMinor,
  calculateHomeTotalGbpMinor,
  eurMinorToGbpMinor,
  formatMajorFromMinor,
  accountBalances,
  EUR_TO_GBP_RATE,
} from '../src/data/accountBalances.js'
import { EUR_STATEMENT_SOURCE } from '../src/data/eurStatementImport.js'

const eurCredits = EUR_CREDITS_MINOR.reduce((s, e) => s + e.amountMinor, 0)
const eurDebits = EUR_DEBITS_MINOR.reduce((s, e) => s + e.amountMinor, 0)

assert.equal(EUR_FEES_MINOR, 0, 'No EUR fees posted')
assert.equal(
  calculateEurClosingMinor(),
  EUR_OPENING_MINOR + eurCredits - eurDebits - EUR_FEES_MINOR,
  'EUR documented closing formula',
)

assert.equal(EUR_STATEMENT_SOURCE.closingBalanceMajor, 1518.43)
assert.equal(STATEMENT_EUR_CLOSING_MINOR, 151_843)
assert.equal(DISPLAYED_EUR_CLOSING_MINOR, 302_706)
assert.equal(calculateDisplayedEurMinor(), 302_706, 'Displayed EUR closing')
assert.equal(formatMajorFromMinor(calculateDisplayedEurMinor()), '3,027.06')

assert.equal(GBP_OPENING_MINOR, 0, 'GBP zeroed')
assert.equal(calculateGbpClosingMinor(), 0, 'GBP closing = 0.00')
assert.equal(formatMajorFromMinor(calculateGbpClosingMinor()), '0.00')

assert.equal(EUR_TO_GBP_RATE, 0.85)
assert.equal(eurMinorToGbpMinor(302_706), 257_300)
assert.equal(calculateHomeTotalGbpMinor(), 0 + 257_300)
assert.equal(formatMajorFromMinor(calculateHomeTotalGbpMinor()), '2,573.00')

assert.equal(accountBalances.eur, '3,027.06')
assert.equal(accountBalances.gbp, '0.00')
assert.equal(accountBalances.homeTotalGbp, '2,573.00')

console.log('verify-balances: PASS')
console.log(JSON.stringify({
  eurDocumented: formatMajorFromMinor(calculateEurClosingMinor()),
  eurDisplayed: accountBalances.eur,
  gbpClosing: accountBalances.gbp,
  homeTotalGbp: accountBalances.homeTotalGbp,
  rate: EUR_TO_GBP_RATE,
  statementClosing: EUR_STATEMENT_SOURCE.closingBalanceMajor,
}, null, 2))
