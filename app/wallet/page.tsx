"use client"

import { ShoppingCart, ArrowDown } from "lucide-react"
import { Button } from "@/components/ui/button"
import { BottomNav } from "@/components/bottom-nav"
import { ProtectedRoute } from "@/components/protected-route"
import { mockWalletStats, mockTransactions, type Transaction } from "@/lib/mock-data"
import { cn } from "@/lib/utils"
import { useState } from "react"

function TransactionIcon({ type }: { type: Transaction["type"] }) {
  if (type === "deposit") {
    return (
      <div className="h-12 w-12 rounded-full bg-slate-700/50 flex items-center justify-center">
        <ArrowDown className="h-5 w-5 text-cyan-400" />
      </div>
    )
  }
  return (
    <div className="h-12 w-12 rounded-full bg-slate-700/50 flex items-center justify-center">
      <ShoppingCart className="h-5 w-5 text-cyan-400" />
    </div>
  )
}

function WalletContent() {
  const [activeFilter, setActiveFilter] = useState("all")

  const filterTabs = [
    { id: "all", label: "All" },
    { id: "deposit", label: "Deposit" },
    { id: "order_payment", label: "Order Payment" },
    { id: "refund", label: "Refund" },
  ]

  const filteredTransactions =
    activeFilter === "all" ? mockTransactions : mockTransactions.filter((t) => t.type === activeFilter)

  return (
    <div className="min-h-screen bg-background text-foreground pb-16">
      {/* Header */}
      <header className="px-3 pt-5 pb-3 flex items-center justify-between">
        <h1 className="text-2xl font-bold">Wallet</h1>
        <Button className="bg-accent hover:bg-accent/90 active:bg-accent/80 text-accent-foreground font-bold px-5 py-2 text-sm rounded-xl">
          Deposit
        </Button>
      </header>

      {/* Balance Card */}
      <div className="px-3 mb-4">
        <div className="bg-card/50 rounded-2xl border border-border p-4">
          <div className="text-center mb-3">
            <p className="text-[10px] text-muted-foreground uppercase tracking-wider mb-1">Total Balance</p>
            <p className="text-4xl font-bold">
              <span className="text-accent">$</span>
              {mockWalletStats.totalBalance.toFixed(2)}
            </p>
          </div>

          <div className="bg-muted/50 rounded-xl p-2.5 mb-2.5">
            <div className="flex items-center justify-between">
              <span className="text-muted-foreground text-xs">Pending Amount</span>
              <span className="text-base font-semibold text-warning">${mockWalletStats.pendingAmount.toFixed(2)}</span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2.5">
            <div className="bg-muted/50 rounded-xl p-2.5">
              <p className="text-muted-foreground text-[10px] mb-0.5">Total Spent</p>
              <p className="text-lg font-bold">${mockWalletStats.totalSpent.toFixed(2)}</p>
            </div>
            <div className="bg-muted/50 rounded-xl p-2.5">
              <p className="text-muted-foreground text-[10px] mb-0.5">Total Profit</p>
              <p className="text-lg font-bold text-success">${mockWalletStats.totalProfit.toFixed(2)}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="px-3 mb-4">
        <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-hide">
          {filterTabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveFilter(tab.id)}
              className={cn(
                "px-4 py-2 rounded-full text-xs font-semibold whitespace-nowrap transition-all",
                activeFilter === tab.id
                  ? "bg-accent text-accent-foreground"
                  : "bg-card/50 text-muted-foreground hover:bg-card active:scale-95",
              )}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Transactions List */}
      <div className="px-3 pb-3">
        <div className="space-y-2.5">
          {filteredTransactions.map((transaction) => {
            const isPositive = transaction.type === "deposit" || transaction.type === "order_payment"
            return (
              <div key={transaction.id} className="bg-card/50 border border-border rounded-xl p-3">
                <div className="flex items-center gap-2.5">
                  <TransactionIcon type={transaction.type} />
                  <div className="flex-1 min-w-0">
                    <h3 className="text-sm font-bold uppercase mb-0.5">
                      {transaction.type === "order_payment"
                        ? "Order Payment"
                        : transaction.type === "deposit"
                          ? "Deposit"
                          : "Refund"}
                    </h3>
                    <p className="text-[10px] text-muted-foreground">
                      {transaction.date}, {transaction.timestamp}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className={cn("text-lg font-bold mb-0.5", isPositive ? "text-accent" : "text-destructive")}>
                      {isPositive ? "+" : "-"}${transaction.amount.toFixed(2)}
                    </p>
                    <p className="text-[10px] text-success capitalize">{transaction.status}</p>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>

      <BottomNav />
    </div>
  )
}

export default function WalletPage() {
  return (
    <ProtectedRoute>
      <WalletContent />
    </ProtectedRoute>
  )
}
