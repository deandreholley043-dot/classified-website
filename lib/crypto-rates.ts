// Crypto exchange rate utilities
export type CryptoType = "BTC" | "ETH" | "USDC" | "USDT"

// Mock exchange rates - In production, fetch from real API like CoinGecko or CryptoCompare
const MOCK_RATES: Record<CryptoType, number> = {
  BTC: 95000, // $95,000 per BTC
  ETH: 3500, // $3,500 per ETH
  USDC: 1.0, // $1 per USDC (stablecoin)
  USDT: 1.0, // $1 per USDT (stablecoin)
}

/**
 * Get current exchange rate for a crypto type
 * In production, this should fetch from a real exchange rate API
 */
export async function getExchangeRate(cryptoType: CryptoType): Promise<number> {
  // TODO: Replace with real API call
  // Example: const response = await fetch(`https://api.coingecko.com/api/v3/simple/price?ids=${coinId}&vs_currencies=usd`)
  return MOCK_RATES[cryptoType]
}

/**
 * Convert crypto amount to USD
 */
export async function convertCryptoToUSD(
  cryptoType: CryptoType,
  cryptoAmount: number,
): Promise<{ usd: number; rate: number }> {
  const rate = await getExchangeRate(cryptoType)
  const usd = cryptoAmount * rate
  return { usd, rate }
}

/**
 * Convert USD to crypto amount
 */
export async function convertUSDToCrypto(
  cryptoType: CryptoType,
  usdAmount: number,
): Promise<{ crypto: number; rate: number }> {
  const rate = await getExchangeRate(cryptoType)
  const crypto = usdAmount / rate
  return { crypto, rate }
}

/**
 * Get all current exchange rates
 */
export async function getAllExchangeRates(): Promise<Record<CryptoType, number>> {
  return {
    BTC: await getExchangeRate("BTC"),
    ETH: await getExchangeRate("ETH"),
    USDC: await getExchangeRate("USDC"),
    USDT: await getExchangeRate("USDT"),
  }
}
