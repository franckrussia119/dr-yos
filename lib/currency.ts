import { CATALOG_CONFIG } from './products'

export function formatXAF(amount: number): string {
  return new Intl.NumberFormat('en-US').format(amount) + ' XAF'
}

/** "~$12.30", or an empty string when USD prices are switched off in the admin page. */
export function formatUSD(amountXAF: number): string {
  if (!CATALOG_CONFIG.showUsd || !CATALOG_CONFIG.rate) return ''
  return '~$' + (amountXAF / CATALOG_CONFIG.rate).toFixed(2)
}
