/**
 * Private / unverified transfer imports.
 *
 * Source PDFs live under scratch/private-reference/ (gitignored)
 * and must NOT be published to public/ or Vercel.
 *
 * verified: false until confirmed against the account provider.
 * Do not invent missing payout clock times.
 */

export const unverifiedTransferImports = {
  /**
   * Source file: 965.pdf
   * Local private copy: scratch/private-reference/965_PRIVATE.pdf
   * Sender Zahoor Ahmed → Altankhuyag Bayarsaikhan, −965 EUR.
   * Printed transfer #2475856935 matches the number already stored for Roman Suslikov.
   * Note: PDF prints BST on December 28 (UK winter is GMT).
   */
  'import-2812-zahoor-altankhuyag-965': {
    verified: false,
    sourceFileName: '965.pdf',
    privateStoragePath: 'scratch/private-reference/965_PRIVATE.pdf',
    publicConfirmationPath: 'public/confirmations/altankhuyag-bayarsaikhan-source.pdf',
    linkedTransactionId: 'tx-import-altankhuyag-bayarsaikhan-965',
    extracted: {
      senderName: 'Zahoor Ahmed',
      senderAddressLines: [
        'Office 2587 321-323 High Road, Chadwell Health',
        'Essex, RM6 6AX',
        'United Kingdom',
      ],
      recipientName: 'Altankhuyag Bayarsaikhan',
      amountMajor: 965.0,
      currency: 'EUR',
      feesMajor: 0.0,
      createdAtSource: 'December 28, 2026 13:35:58 BST',
      fundedAtSource: 'December 28, 2026 13:41:25 BST',
      paidOutAtSource: 'December 28, 2026',
      payoutClockTimeAvailable: false,
      decemberBstDiscrepancy: true,
      transferNumberPrinted: '#2475856935',
      membershipNumberPrinted: 'P101684505',
      bankingPartnerReference: 'GW26100723803737',
      paymentReference: 'Zahoor Ahmed',
      senderSideIban: 'BE58 9030 1491 1979',
      senderSideBic: 'TRWIBEB1XXX',
      paidOutFromNamePrinted: 'Zahoor Ahmed',
      recipientBankName: 'BNP PARIBAS S.A.',
      recipientIban: 'DE70 7603 0080 0260 0959 03',
      recipientBic: 'CSDBDE71XXX',
    },
  },

  /**
   * Source: 26/12/2026 confirmation screenshot (no PDF file provided).
   * Sender Zain Ul Abideen → Tina Boznik, −2,146 EUR.
   * Confirmation prints Zain ul Abideen on Paid out from Name.
   * BST on December 26 flagged (UK winter is GMT).
   */
  'import-2612-zain-tina-2146': {
    verified: false,
    sourceFileName: '26/12/2026 confirmation screenshot',
    privateStoragePath: null,
    publicConfirmationPath: null,
    linkedTransactionId: 'tx-import-tina-boznik-2146',
    extracted: {
      senderName: 'Zain Ul Abideen',
      senderAddressLines: [
        'Office 2587 321-323 High Road, Chadwell Health',
        'Essex, RM6 6AX',
        'United Kingdom',
      ],
      recipientName: 'Tina Boznik',
      amountMajor: 2146.0,
      currency: 'EUR',
      feesMajor: 0.0,
      createdAtSource: 'December 26, 2026 04:35:58 BST',
      fundedAtSource: 'December 26, 2026 04:41:25 BST',
      paidOutAtSource: 'December 26, 2026',
      payoutClockTimeAvailable: false,
      decemberBstDiscrepancy: true,
      transferNumberPrinted: '#2475855237',
      membershipNumberPrinted: 'P101684505',
      bankingPartnerReference: 'GW26100723803737',
      paymentReference: 'Zain Ul Abideen',
      senderSideIban: 'BE58 9030 1491 1979',
      senderSideBic: 'TRWIBEB1XXX',
      paidOutFromNamePrinted: 'Zain ul Abideen',
      recipientBankName: 'Raiffeisenbank',
      recipientIban: 'AT03 3621 0000 0605 3110',
      recipientBic: 'RZSTAT2G210',
    },
  },

  /**
   * Source file: 1819.pdf
   * Local private copy: scratch/private-reference/1819_PRIVATE.pdf
   * Sender Umer Draz Afzal → Tobias Trageiser, −1,819 EUR.
   * PDF prints Umar on Amount paid / Paid out from Name.
   * BST on December 26 flagged (UK winter is GMT).
   */
  'import-1819-umer-tobias-1819': {
    verified: false,
    sourceFileName: '1819.pdf',
    privateStoragePath: 'scratch/private-reference/1819_PRIVATE.pdf',
    publicConfirmationPath: 'public/confirmations/tobias-trageiser-source.pdf',
    linkedTransactionId: 'tx-import-tobias-trageiser-1819',
    extracted: {
      senderName: 'Umer Draz Afzal',
      senderAddressLines: [
        'Office 2587 321-323 High Road, Chadwell Health',
        'Essex, RM6 6AX',
        'United Kingdom',
      ],
      recipientName: 'Tobias Trageiser',
      amountMajor: 1819.0,
      currency: 'EUR',
      feesMajor: 0.0,
      createdAtSource: 'December 26, 2026 01:10:58 BST',
      fundedAtSource: 'December 26, 2026 01:16:25 BST',
      paidOutAtSource: 'December 26, 2026',
      payoutClockTimeAvailable: false,
      decemberBstDiscrepancy: true,
      transferNumberPrinted: '#2475854637',
      membershipNumberPrinted: 'P101684505',
      bankingPartnerReference: 'GW26100723803737',
      paymentReference: 'UMER DRAZ AFZAL',
      senderSideIban: 'BE58 9030 1491 1979',
      senderSideBic: 'TRWIBEB1XXX',
      paidOutFromNamePrinted: 'Umar Draz Afzal',
      recipientBankName: 'Deutsche Kreditbank Berlin',
      recipientIban: 'DE46 1203 0000 1201 0774 58',
      recipientBic: 'BYLADEM1001',
    },
  },

  /**
   * Source: 24/12/2026 confirmation screenshot (no PDF file provided).
   * Sender Umer Draz Afzal → Roman Suslikov, −874 EUR.
   * Confirmation prints Umar on Amount paid / Paid out from Name.
   * BST on December 24 flagged (UK winter is GMT).
   */
  'import-2412-umer-roman-874': {
    verified: false,
    sourceFileName: '24/12/2026 confirmation screenshot',
    privateStoragePath: null,
    publicConfirmationPath: null,
    linkedTransactionId: 'tx-import-roman-suslikov-874',
    extracted: {
      senderName: 'Umer Draz Afzal',
      senderAddressLines: [
        'Office 2587 321-323 High Road, Chadwell Health',
        'Essex, RM6 6AX',
        'United Kingdom',
      ],
      recipientName: 'Roman Suslikov',
      amountMajor: 874.0,
      currency: 'EUR',
      feesMajor: 0.0,
      createdAtSource: 'December 24, 2026 04:35:58 BST',
      fundedAtSource: 'December 24, 2026 04:41:25 BST',
      paidOutAtSource: 'December 24, 2026',
      payoutClockTimeAvailable: false,
      decemberBstDiscrepancy: true,
      transferNumberPrinted: '#2475856935',
      membershipNumberPrinted: 'P101684505',
      bankingPartnerReference: 'GW26100723803737',
      paymentReference: 'UMER DRAZ AFZAL',
      senderSideIban: 'BE58 9030 1491 1979',
      senderSideBic: 'TRWIBEB1XXX',
      paidOutFromNamePrinted: 'Umar Draz Afzal',
      recipientBankName: 'BANCO BILBAO VIZCAYA ARGENTARIA',
      recipientIban: 'ES56 0182 5319 7402 0820 2581',
      recipientBic: 'BBVAESMMXXX',
    },
  },

  /**
   * Source file: 1493.pdf
   * Local private copy: scratch/private-reference/1493_PRIVATE.pdf
   * Sender Umer Draz Afzal → Adam Januszka, −1,493 EUR.
   * Note: PDF prints BST on December 21 (UK winter is GMT) — flag timezone discrepancy.
   * Created clock on PDF has no seconds (10:58 BST).
   */
  'import-1493-umer-adam-1493': {
    verified: false,
    sourceFileName: '1493.pdf',
    privateStoragePath: 'scratch/private-reference/1493_PRIVATE.pdf',
    publicConfirmationPath: 'public/confirmations/adam-januszka-source.pdf',
    linkedTransactionId: 'tx-import-adam-januszka-1493',
    extracted: {
      senderName: 'Umer Draz Afzal',
      senderAddressLines: [
        'Office 2587 321-323 High Road, Chadwell Health',
        'Essex, RM6 6AX',
        'United Kingdom',
      ],
      recipientName: 'Adam Januszka',
      amountMajor: 1493.0,
      currency: 'EUR',
      feesMajor: 0.0,
      createdAtSource: 'December 21, 2026 10:58 BST',
      fundedAtSource: 'December 21, 2026 11:04:25 BST',
      paidOutAtSource: 'December 21, 2026',
      payoutClockTimeAvailable: false,
      decemberBstDiscrepancy: true,
      transferNumberPrinted: '#2475888961',
      membershipNumberPrinted: 'P101684505',
      bankingPartnerReference: 'GW26100723803737',
      paymentReference: 'UMER DRAZ AFZAL',
      senderSideIban: 'BE58 9030 1491 1979',
      senderSideBic: 'TRWIBEB1XXX',
      paidOutFromNamePrinted: 'Umer Draz Afzal',
      recipientBankName: 'Sparkasse Regen-Viechtach',
      recipientIban: 'DE46 7415 1450 0240 4602 04',
      recipientBic: 'BYLADEM1REG',
    },
  },

  /**
   * Source file: 4476.pdf
   * Local private copy: scratch/private-reference/4476_PRIVATE.pdf
   * Sender Umer Draz Afzal → Carolin Christina Schuberth, −4,476 EUR.
   * Note: PDF prints BST on December 17 (UK winter is GMT) — flag timezone discrepancy.
   */
  'import-4476-umer-carolin-4476': {
    verified: false,
    sourceFileName: '4476.pdf',
    privateStoragePath: 'scratch/private-reference/4476_PRIVATE.pdf',
    publicConfirmationPath: 'public/confirmations/carolin-christina-schuberth-source.pdf',
    linkedTransactionId: 'tx-import-carolin-christina-schuberth-4476',
    extracted: {
      senderName: 'Umer Draz Afzal',
      senderAddressLines: [
        'Office 2587 321-323 High Road, Chadwell Health',
        'Essex, RM6 6AX',
        'United Kingdom',
      ],
      recipientName: 'Carolin Christina Schuberth',
      amountMajor: 4476.0,
      currency: 'EUR',
      feesMajor: 0.0,
      createdAtSource: 'December 17, 2026 12:00:58 BST',
      fundedAtSource: 'December 17, 2026 12:06:25 BST',
      paidOutAtSource: 'December 17, 2026',
      payoutClockTimeAvailable: false,
      decemberBstDiscrepancy: true,
      transferNumberPrinted: '#2475885156',
      membershipNumberPrinted: 'P101684505',
      bankingPartnerReference: 'GW26100723803737',
      paymentReference: 'UMER DRAZ AFZAL',
      senderSideIban: 'BE58 9030 1491 1979',
      senderSideBic: 'TRWIBEB1XXX',
      paidOutFromNamePrinted: 'Umer Draz Afzal',
      recipientBankName: 'HypoVereinsbank',
      recipientIban: 'DE53 7712 0073 0301 5085 14',
      recipientBic: 'HYVEDEMM289',
    },
  },

  /**
   * Source file: 3931__2_.pdf
   * Local private copy: scratch/private-reference/3931_2_PRIVATE.pdf
   * Sender Umer Draz Afzal → Rolf Schneider, −3,931 EUR.
   * Note: PDF prints BST on December 14 (UK winter is GMT) — flag timezone discrepancy.
   */
  'import-3931-umer-rolf-3931': {
    verified: false,
    sourceFileName: '3931__2_.pdf',
    privateStoragePath: 'scratch/private-reference/3931_2_PRIVATE.pdf',
    publicConfirmationPath: 'public/confirmations/rolf-schneider-source.pdf',
    linkedTransactionId: 'tx-import-rolf-schneider-3931',
    extracted: {
      senderName: 'Umer Draz Afzal',
      senderAddressLines: [
        'Office 2587 321-323 High Road, Chadwell Health',
        'Essex, RM6 6AX',
        'United Kingdom',
      ],
      recipientName: 'Rolf Schneider',
      amountMajor: 3931.0,
      currency: 'EUR',
      feesMajor: 0.0,
      createdAtSource: 'December 14, 2026 03:42:58 BST',
      fundedAtSource: 'December 14, 2026 03:48:25 BST',
      paidOutAtSource: 'December 14, 2026',
      payoutClockTimeAvailable: false,
      decemberBstDiscrepancy: true,
      transferNumberPrinted: '#2475852126',
      membershipNumberPrinted: 'P101684505',
      bankingPartnerReference: 'GW26100723803737',
      paymentReference: 'UMER DRAZ AFZAL',
      senderSideIban: 'BE58 9030 1491 1979',
      senderSideBic: 'TRWIBEB1XXX',
      paidOutFromNamePrinted: 'Umer Draz Afzal',
      recipientBankName: 'ING DiBa',
      recipientIban: 'DE41 5001 0517 5442 6284 26',
      recipientBic: 'INGDDEFFXXX',
    },
  },

  /**
   * Source file: 873.pdf
   * Local private copy: scratch/private-reference/873_PRIVATE.pdf
   * Sender Umer Draz Afzal → Abdel Rodriguez Marquez, −873 EUR.
   * Note: PDF prints BST on December 08 (UK winter is GMT) — flag timezone discrepancy.
   * PDF also prints "Umar Draz Afzal" on Amount paid / Paid out from Name.
   */
  'import-873-umer-abdel-873': {
    verified: false,
    sourceFileName: '873.pdf',
    privateStoragePath: 'scratch/private-reference/873_PRIVATE.pdf',
    publicConfirmationPath: 'public/confirmations/abdel-rodriguez-marquez-source.pdf',
    linkedTransactionId: 'tx-import-abdel-rodriguez-marquez-873',
    extracted: {
      senderName: 'Umer Draz Afzal',
      senderAddressLines: [
        'Office 2587 321-323 High Road, Chadwell Health',
        'Essex, RM6 6AX',
        'United Kingdom',
      ],
      recipientName: 'Abdel Rodriguez Marquez',
      amountMajor: 873.0,
      currency: 'EUR',
      feesMajor: 0.0,
      createdAtSource: 'December 08, 2026 06:10:58 BST',
      fundedAtSource: 'December 08, 2026 06:16:25 BST',
      paidOutAtSource: 'December 08, 2026',
      payoutClockTimeAvailable: false,
      decemberBstDiscrepancy: true,
      transferNumberPrinted: '#2418285688',
      membershipNumberPrinted: 'P101684505',
      bankingPartnerReference: 'GW26100723803737',
      paymentReference: 'UMER DRAZ AFZAL',
      senderSideIban: 'BE58 9030 1491 1979',
      senderSideBic: 'TRWIBEB1XXX',
      paidOutFromNamePrinted: 'Umar Draz Afzal',
      recipientBankName: 'REVOLUT BANK UAB',
      recipientIban: 'ES43 1583 0001 1690 6157 5277',
      recipientBic: 'REVOESM2XXX',
    },
  },

  /**
   * Source file: 672 (2).pdf
   * Local private copy: scratch/private-reference/672_2_PRIVATE.pdf
   * Sender Nazar Hussain → Zhichao Wang, −672 EUR.
   * Note: PDF prints BST on November 23 (UK winter is GMT) — flag timezone discrepancy.
   * Paid-out-from IBAN is sender-side only — does not set receiving-account ownership.
   */
  'import-672-2-nazar-zhichao-672': {
    verified: false,
    sourceFileName: '672 (2).pdf',
    privateStoragePath: 'scratch/private-reference/672_2_PRIVATE.pdf',
    publicConfirmationPath: 'public/confirmations/zhichao-wang-source.pdf',
    linkedTransactionId: 'tx-import-zhichao-wang-672',
    extracted: {
      senderName: 'Nazar Hussain',
      senderAddressLines: [
        'Office 2587 321-323 High Road, Chadwell Health',
        'Essex, RM6 6AX',
        'United Kingdom',
      ],
      recipientName: 'Zhichao Wang',
      amountMajor: 672.0,
      currency: 'EUR',
      feesMajor: 0.0,
      createdAtSource: 'November 23, 2026 11:36:58 BST',
      fundedAtSource: 'November 23, 2026 11:43:25 BST',
      paidOutAtSource: 'November 23, 2026',
      payoutClockTimeAvailable: false,
      novemberBstDiscrepancy: true,
      transferNumberPrinted: '#2858268525',
      membershipNumberPrinted: 'P101684505',
      bankingPartnerReference: 'GW26100723803737',
      paymentReference: 'Nazar Hussain',
      // Paid-out-from (sender-side) — not the authorized EUR receiving IBAN.
      senderSideIban: 'BE58 9030 1491 1979',
      senderSideBic: 'TRWIBEB1XXX',
      recipientBankName: 'BUNQ NIEDERLASSUNG DEUTSCHLAND',
      recipientIban: 'DE33 3701 9000 1011 6510 21',
      recipientBic: 'BUNQDE82XXX',
    },
  },

  /**
   * Source file: 672 _1_.pdf
   * Local private copy: scratch/private-reference/672_1_rita-kneisel-PRIVATE.pdf
   */
  'import-672-1-rita-kneisel-1538': {
    verified: false,
    sourceFileName: '672 _1_ (1).pdf',
    privateStoragePath: 'scratch/private-reference/672_1_rita-kneisel-PRIVATE.pdf',
    publicConfirmationPath: 'public/confirmations/rita-kneisel-shahan-confirmation.pdf',
    linkedTransactionId: 'tx-import-muhammad-shahan-afzal-khan',
    extracted: {
      senderName: 'Rita und Günther Kneisel',
      senderAddressLines: [
        'Office 2587 321-323 High Road, Chadwell Health',
        'Essex, RM6 6AX',
        'United Kingdom',
      ],
      recipientName: 'Muhammad Shahan Afzal Khan',
      amountMajor: 1538.0,
      currency: 'EUR',
      feesMajor: 0.0,
      createdAtSource: 'November 24, 2026 07:35:21 CET',
      fundedAtSource: 'November 24, 2026 07:39:19 CET',
      paidOutAtSource: 'November 24, 2026',
      payoutClockTimeAvailable: false,
      transferNumberPrinted: '#2858668525',
      membershipNumberPrinted: 'P101634505',
      bankingPartnerReference: 'GW26100713803737',
      paymentReference: 'Rita und Günther Kneisel',
      senderSideIban: 'DE46 5306 1230 0007 0327 57',
      senderSideBic: 'GENODEF1HUE',
      recipientBankName: 'United People\'s Bank',
      recipientIban: 'DE35 5909 2000 1565 4902 02',
      // Updated from replacement PDF (was BUNQDE82XXX on prior 672 _1_.pdf).
      recipientBic: 'GENODE51SB2',
    },
  },
}
