import { NextResponse } from "next/server"
import { v4 as uuidv4 } from "uuid"
import { query } from "@/lib/db"
import { convertCryptoToUSD, type CryptoType } from "@/lib/crypto-rates"

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { userId, cryptoType, amountCrypto } = body as {
      userId: string
      cryptoType: CryptoType
      amountCrypto: number
    }

    if (!userId || !cryptoType || !amountCrypto) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 })
    }

    const { usd: amountUsd, rate: exchangeRate } = await convertCryptoToUSD(cryptoType, amountCrypto)

    // Create payment record
    const paymentId = uuidv4()
    await query(
      `INSERT INTO payments (id, user_id, crypto_type, amount_crypto, amount_usd, exchange_rate, status)
       VALUES (?, ?, ?, ?, ?, ?, 'completed')`,
      [paymentId, userId, cryptoType, amountCrypto, amountUsd, exchangeRate],
    )

    const balanceColumn = `${cryptoType.toLowerCase()}_balance_usd`
    await query(`UPDATE users SET ${balanceColumn} = ${balanceColumn} + ? WHERE id = ?`, [amountUsd, userId])

    // Create transaction record
    const transactionId = uuidv4()
    await query(
      `INSERT INTO transactions (id, user_id, crypto_type, amount_crypto, amount_usd, type, description)
       VALUES (?, ?, ?, ?, ?, 'deposit', ?)`,
      [
        transactionId,
        userId,
        cryptoType,
        amountCrypto,
        amountUsd,
        `Deposited ${amountCrypto} ${cryptoType} ($${amountUsd.toFixed(2)} USD)`,
      ],
    )

    return NextResponse.json({
      success: true,
      paymentId,
      amountUsd,
      exchangeRate,
    })
  } catch (error) {
    console.error("Deposit error:", error)
    return NextResponse.json({ error: "Failed to process deposit" }, { status: 500 })
  }
}
