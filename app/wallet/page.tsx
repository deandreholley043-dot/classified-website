"use client"

import { useState } from "react"
import { useAuth } from "@/lib/auth-context"
import { useRouter } from "next/navigation"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Wallet, ArrowDownToLine, ArrowUpFromLine, Bitcoin } from "lucide-react"
import { btcToUsd } from "@/lib/sanitize-html"

type Transaction = {
  id: string
  type: "deposit" | "withdrawal" | "payment" | "refund"
  amount: number
  amountUsd: number
  date: string
  description: string
  status: "completed" | "pending" | "failed"
}

export default function WalletPage() {
  const { user } = useAuth()
  const router = useRouter()
  const [depositAmount, setDepositAmount] = useState("")
  const [withdrawAmount, setWithdrawAmount] = useState("")
  const [isProcessing, setIsProcessing] = useState(false)

  // Mock transaction history
  const [transactions] = useState<Transaction[]>([
    {
      id: "1",
      type: "deposit",
      amount: 0.05,
      amountUsd: 3250,
      date: "2025-01-15",
      description: "Bitcoin deposit",
      status: "completed",
    },
    {
      id: "2",
      type: "payment",
      amount: 0.00077,
      amountUsd: 50,
      date: "2025-01-14",
      description: "Sponsored ad payment",
      status: "completed",
    },
  ])

  if (!user) {
    router.push("/login")
    return null
  }

  const handleDeposit = async () => {
    if (!depositAmount || Number.parseFloat(depositAmount) <= 0) {
      alert("Please enter a valid amount")
      return
    }

    setIsProcessing(true)
    console.log("[v0] Processing deposit:", depositAmount, "BTC")

    // Simulate deposit processing
    await new Promise((resolve) => setTimeout(resolve, 1500))

    alert(`Deposit of ${depositAmount} BTC initiated! This is a mock transaction.`)
    setDepositAmount("")
    setIsProcessing(false)
  }

  const handleWithdraw = async () => {
    if (!withdrawAmount || Number.parseFloat(withdrawAmount) <= 0) {
      alert("Please enter a valid amount")
      return
    }

    if (Number.parseFloat(withdrawAmount) > user.btcBalance) {
      alert("Insufficient balance")
      return
    }

    setIsProcessing(true)
    console.log("[v0] Processing withdrawal:", withdrawAmount, "BTC")

    // Simulate withdrawal processing
    await new Promise((resolve) => setTimeout(resolve, 1500))

    alert(`Withdrawal of ${withdrawAmount} BTC initiated! This is a mock transaction.`)
    setWithdrawAmount("")
    setIsProcessing(false)
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-6xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground">My Wallet</h1>
          <p className="text-muted-foreground">Manage your Bitcoin balance and transactions</p>
        </div>

        {/* Balance Card */}
        <Card className="border-primary mb-8">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Wallet className="h-5 w-5 text-primary" />
              Wallet Balance
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="p-6 bg-gradient-to-br from-primary/10 to-primary/5 rounded-lg border border-primary/20">
                <div className="flex items-center gap-2 mb-2">
                  <Bitcoin className="h-5 w-5 text-primary" />
                  <p className="text-sm text-muted-foreground">Bitcoin Balance</p>
                </div>
                <p className="text-4xl font-bold text-foreground">{user.btcBalance.toFixed(6)} BTC</p>
              </div>
              <div className="p-6 bg-gradient-to-br from-secondary to-secondary/50 rounded-lg border border-primary/20">
                <p className="text-sm text-muted-foreground mb-2">USD Equivalent</p>
                <p className="text-4xl font-bold text-foreground">${btcToUsd(user.btcBalance).toFixed(2)}</p>
                <p className="text-xs text-muted-foreground mt-2">Rate: 1 BTC = $65,000</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Tabs defaultValue="deposit" className="space-y-6">
          <TabsList className="border border-primary">
            <TabsTrigger value="deposit">
              <ArrowDownToLine className="mr-2 h-4 w-4" />
              Deposit
            </TabsTrigger>
            <TabsTrigger value="withdraw">
              <ArrowUpFromLine className="mr-2 h-4 w-4" />
              Withdraw
            </TabsTrigger>
            <TabsTrigger value="history">Transaction History</TabsTrigger>
          </TabsList>

          {/* Deposit */}
          <TabsContent value="deposit">
            <Card className="border-primary">
              <CardHeader>
                <CardTitle>Deposit Bitcoin</CardTitle>
                <CardDescription>Add funds to your wallet to pay for sponsored ads</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="deposit-amount">Amount (BTC)</Label>
                    <Input
                      id="deposit-amount"
                      type="number"
                      step="0.00000001"
                      value={depositAmount}
                      onChange={(e) => setDepositAmount(e.target.value)}
                      placeholder="0.00000000"
                      className="border-primary"
                    />
                    {depositAmount && (
                      <p className="text-sm text-muted-foreground">
                        ≈ ${btcToUsd(Number.parseFloat(depositAmount)).toFixed(2)} USD
                      </p>
                    )}
                  </div>

                  <div className="p-4 bg-secondary rounded-lg border border-primary/20">
                    <p className="text-sm font-semibold mb-2">Deposit Address (Mock)</p>
                    <code className="text-xs bg-background p-2 rounded block break-all border border-primary/20">
                      bc1qxy2kgdygjrsqtzq2n0yrf2493p83kkfjhx0wlh
                    </code>
                    <p className="text-xs text-muted-foreground mt-2">
                      This is a mock deposit system. In production, this would be a real Bitcoin address.
                    </p>
                  </div>

                  <Button
                    onClick={handleDeposit}
                    disabled={isProcessing || !depositAmount}
                    className="w-full bg-primary text-primary-foreground hover:bg-primary/90"
                  >
                    {isProcessing ? "Processing..." : "Confirm Deposit"}
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Withdraw */}
          <TabsContent value="withdraw">
            <Card className="border-primary">
              <CardHeader>
                <CardTitle>Withdraw Bitcoin</CardTitle>
                <CardDescription>Transfer funds from your wallet to an external address</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="withdraw-amount">Amount (BTC)</Label>
                    <Input
                      id="withdraw-amount"
                      type="number"
                      step="0.00000001"
                      value={withdrawAmount}
                      onChange={(e) => setWithdrawAmount(e.target.value)}
                      placeholder="0.00000000"
                      className="border-primary"
                    />
                    {withdrawAmount && (
                      <p className="text-sm text-muted-foreground">
                        ≈ ${btcToUsd(Number.parseFloat(withdrawAmount)).toFixed(2)} USD
                      </p>
                    )}
                    <p className="text-xs text-muted-foreground">Available balance: {user.btcBalance.toFixed(6)} BTC</p>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="withdraw-address">Withdrawal Address</Label>
                    <Input id="withdraw-address" placeholder="bc1q..." className="border-primary font-mono text-sm" />
                  </div>

                  <Button
                    onClick={handleWithdraw}
                    disabled={isProcessing || !withdrawAmount}
                    className="w-full bg-primary text-primary-foreground hover:bg-primary/90"
                  >
                    {isProcessing ? "Processing..." : "Confirm Withdrawal"}
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Transaction History */}
          <TabsContent value="history">
            <Card className="border-primary">
              <CardHeader>
                <CardTitle>Transaction History</CardTitle>
                <CardDescription>View all your wallet transactions</CardDescription>
              </CardHeader>
              <CardContent>
                {transactions.length === 0 ? (
                  <p className="text-center py-8 text-muted-foreground">No transactions yet</p>
                ) : (
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Date</TableHead>
                        <TableHead>Type</TableHead>
                        <TableHead>Description</TableHead>
                        <TableHead>Amount (BTC)</TableHead>
                        <TableHead>Amount (USD)</TableHead>
                        <TableHead>Status</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {transactions.map((tx) => (
                        <TableRow key={tx.id}>
                          <TableCell>{new Date(tx.date).toLocaleDateString()}</TableCell>
                          <TableCell>
                            <Badge
                              variant="secondary"
                              className={
                                tx.type === "deposit"
                                  ? "bg-green-100 text-green-800 border-green-300"
                                  : tx.type === "withdrawal"
                                    ? "bg-red-100 text-red-800 border-red-300"
                                    : "bg-blue-100 text-blue-800 border-blue-300"
                              }
                            >
                              {tx.type}
                            </Badge>
                          </TableCell>
                          <TableCell>{tx.description}</TableCell>
                          <TableCell className="font-mono">
                            {tx.type === "withdrawal" || tx.type === "payment" ? "-" : "+"}
                            {tx.amount.toFixed(6)}
                          </TableCell>
                          <TableCell>
                            {tx.type === "withdrawal" || tx.type === "payment" ? "-" : "+"}${tx.amountUsd.toFixed(2)}
                          </TableCell>
                          <TableCell>
                            <Badge
                              variant="secondary"
                              className={
                                tx.status === "completed"
                                  ? "bg-green-100 text-green-800 border-green-300"
                                  : tx.status === "pending"
                                    ? "bg-yellow-100 text-yellow-800 border-yellow-300"
                                    : "bg-red-100 text-red-800 border-red-300"
                              }
                            >
                              {tx.status}
                            </Badge>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                )}
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
