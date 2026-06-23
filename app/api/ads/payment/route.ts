import { NextResponse } from "next/server"
import { query } from "@/lib/db"

type CryptoType = "BTC" | "ETH" | "USDC" | "USDT"

const CRYPTO_RATES: Record<CryptoType, number> = {
  BTC: 95000,
  ETH: 3500,
  USDC: 1,
  USDT: 1,
}

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { userId, adId, cryptoType, amountCrypto } = body as {
      userId: string
      adId: string
      cryptoType: CryptoType
      amountCrypto: number
    }

    if (!userId || !cryptoType || !amountCrypto) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 })
    }

    const rate = CRYPTO_RATES[cryptoType] || 1
    const amountUsd = amountCrypto * rate

    // Get user's crypto balance (stored as crypto amount, not USD)
    const balanceColumn = `${cryptoType.toLowerCase()}_balance`
    const userResult = await query<any[]>(`SELECT ${balanceColumn} as balance FROM users WHERE id = ?`, [userId])

    if (!userResult || userResult.length === 0) {
      return NextResponse.json({ error: "User not found" }, { status: 404 })
    }

    const currentBalance = Number.parseFloat(userResult[0].balance || 0)
    if (currentBalance < amountCrypto) {
      return NextResponse.json({ 
        error: `Insufficient ${cryptoType} balance. You have ${currentBalance.toFixed(6)} but need ${amountCrypto.toFixed(6)}` 
      }, { status: 400 })
    }

    // Deduct from user's balance
    await query(`UPDATE users SET ${balanceColumn} = ${balanceColumn} - ? WHERE id = ?`, [amountCrypto, userId])

    // Create transaction record
    const transactionId = `txn-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`
    await query(
      `INSERT INTO transactions (id, user_id, crypto_type, amount_crypto, amount_usd, type, description, status, created_at) 
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        transactionId,
        userId,
        cryptoType,
        amountCrypto,
        amountUsd,
        "payment",
        `Payment for sponsored ad - ${amountCrypto.toFixed(6)} ${cryptoType} ($${amountUsd.toFixed(2)} USD)`,
        "completed",
        new Date().toISOString(),
      ],
    )

    return NextResponse.json({
      success: true,
      transactionId,
      amountCrypto,
      amountUsd,
      cryptoType,
      exchangeRate: rate,
    })
  } catch (error) {
    console.error("[v0] Payment error:", error)
    return NextResponse.json({ error: "Failed to process payment" }, { status: 500 })
  }
}
