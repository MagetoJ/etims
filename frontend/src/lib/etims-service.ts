export type CheckKind = 'pin' | 'tcc' | 'prn' | 'nil' | 'etims'

const routes: Record<CheckKind, string> = {
  pin: '/v1/kra/pin-by-id',
  tcc: '/v1/kra/tcc-check',
  prn: '/v1/kra/prn-check',
  nil: '/v1/kra/nil-return',
  etims: '/v1/kra/etims-status',
}

export const routeFor = (kind: CheckKind) => routes[kind]

export async function runComplianceCheck(kind: CheckKind, input: Record<string, string>) {
  // Replace this deterministic demo adapter with a server API request when the gateway is connected.
  await new Promise((resolve) => setTimeout(resolve, 450))
  const now = new Date().toISOString()
  const data: Record<CheckKind, Record<string, string>> = {
    pin: { pin: 'A006123456Z', legalName: input.id ? 'JAMBO DIGITAL SERVICES LTD' : 'SAMPLE KENYA BUSINESS LTD', status: 'Active', taxStation: 'Nairobi North' },
    tcc: { pin: input.pin || 'P051234567A', tccStatus: 'Valid', validUntil: '2026-12-31', etimsStatus: 'OSCU Active', exemption: 'No exemption recorded' },
    prn: { prn: input.prn || 'PRN2026-8841-0027', status: 'Paid / Cleared', amount: 'KES 18,450.00', settlementRef: 'EQB-SET-472801' },
    nil: { acknowledgement: `KRA-NIL-${new Date().getFullYear()}-${Math.floor(100000 + Math.random() * 900000)}`, obligation: input.obligation || 'VAT', period: input.period || 'Previous month', status: 'Submitted successfully' },
    etims: { pin: input.pin || 'P051234567A', deviceStatus: 'OSCU Active', branchId: '00', lastSync: 'Just now' },
  }
  return { route: routes[kind], timestamp: now, ...data[kind] }
}

export async function issueInvoice(description: string) {
  await new Promise((resolve) => setTimeout(resolve, 500))
  return { route: '/v1/invoices/issue', status: 'Signed by KRA', invoiceNo: `INV-2026-${Math.floor(10000 + Math.random() * 89999)}`, unspsc: '81111500', amount: 'KES 12,000.00', qr: 'KRA|OSCU|00|1429|VALID' }
}

export async function topUpWallet(phone: string, credits: number, amount: number) {
  await new Promise((resolve) => setTimeout(resolve, 700))
  return { route: '/v1/wallet/mpesa-topup', phone, credits, amount, status: 'STK push sent', reference: `MPESA-${Math.floor(100000 + Math.random() * 899999)}` }
}
