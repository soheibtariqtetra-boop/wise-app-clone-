/**
 * Static transfer-confirmation PDF paths keyed by transaction id.
 * Only mapped transfers expose a confirmation file.
 *
 * brigitte-schmidt-source.pdf documents Johannes Kress → Brigitte Schmidt (−1,000 EUR).
 * Do not attach that PDF to the simulated Brigitte incoming demo.
 *
 * viktor-cherniavskyi-source.pdf — Mathias Mundry, und Frau Ina → Viktor Cherniavskyi (−1,013 EUR).
 *
 * rita-kneisel-shahan-confirmation.pdf — replaced 672 _1_ (1).pdf
 * (Rita und Günther Kneisel → Muhammad Shahan Afzal Khan, −1,538 EUR).
 * Recipient BIC on this revision: GENODE51SB2 (was BUNQDE82XXX).
 * Private copy also kept at scratch/private-reference/672_1_rita-kneisel-PRIVATE.pdf.
 *
 * zhichao-wang-source.pdf — 672 (2).pdf
 * (Nazar Hussain → Zhichao Wang, −672 EUR).
 * Private copy: scratch/private-reference/672_2_PRIVATE.pdf.
 *
 * abdel-rodriguez-marquez-source.pdf — 873.pdf
 * (Umer Draz Afzal → Abdel Rodriguez Marquez, −873 EUR).
 * Private copy: scratch/private-reference/873_PRIVATE.pdf.
 *
 * rolf-schneider-source.pdf — 3931__2_.pdf
 * (Umer Draz Afzal → Rolf Schneider, −3,931 EUR).
 * Private copy: scratch/private-reference/3931_2_PRIVATE.pdf.
 *
 * carolin-christina-schuberth-source.pdf — 4476.pdf
 * (Umer Draz Afzal → Carolin Christina Schuberth, −4,476 EUR).
 * Private copy: scratch/private-reference/4476_PRIVATE.pdf.
 *
 * adam-januszka-source.pdf — 1493.pdf
 * (Umer Draz Afzal → Adam Januszka, −1,493 EUR).
 * Private copy: scratch/private-reference/1493_PRIVATE.pdf.
 *
 * tobias-trageiser-source.pdf — 1819.pdf
 * (Umer Draz Afzal → Tobias Trageiser, −1,819 EUR).
 * Private copy: scratch/private-reference/1819_PRIVATE.pdf.
 *
 * altankhuyag-bayarsaikhan-source.pdf — 965.pdf
 * (Zahoor Ahmed → Altankhuyag Bayarsaikhan, −965 EUR).
 * Private copy: scratch/private-reference/965_PRIVATE.pdf.
 */
export const TRANSFER_CONFIRMATION_PDFS = {
  'tx-transfer-jose-antonio-maldonado': '/confirmations/lucas-confirmation.pdf',
  'tx-transfer-brigitte-schmidt': '/confirmations/brigitte-schmidt-source.pdf',
  'tx-demo-viktor-cherniavskyi': '/confirmations/viktor-cherniavskyi-source.pdf',
  'tx-import-muhammad-shahan-afzal-khan': '/confirmations/rita-kneisel-shahan-confirmation.pdf',
  'tx-import-zhichao-wang-672': '/confirmations/zhichao-wang-source.pdf',
  'tx-import-abdel-rodriguez-marquez-873': '/confirmations/abdel-rodriguez-marquez-source.pdf',
  'tx-import-rolf-schneider-3931': '/confirmations/rolf-schneider-source.pdf',
  'tx-import-carolin-christina-schuberth-4476': '/confirmations/carolin-christina-schuberth-source.pdf',
  'tx-import-adam-januszka-1493': '/confirmations/adam-januszka-source.pdf',
  'tx-import-tobias-trageiser-1819': '/confirmations/tobias-trageiser-source.pdf',
  'tx-import-altankhuyag-bayarsaikhan-965': '/confirmations/altankhuyag-bayarsaikhan-source.pdf',
}

export function getTransferConfirmationPdfPath(transactionId) {
  if (!transactionId) return null
  return TRANSFER_CONFIRMATION_PDFS[transactionId] || null
}
