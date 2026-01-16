"use client"

import { Bell, Plus, Search, Grid2x2 } from "lucide-react"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { BottomNav } from "@/components/bottom-nav"
import { ProtectedRoute } from "@/components/protected-route"
import { useAuth } from "@/contexts/auth-context"
import { mockWalletStats, mockOrders, getOrderStatusColor } from "@/lib/mock-data"
import { useState } from "react"

function DashboardContent() {
  const { user } = useAuth()
  const [showNotification, setShowNotification] = useState(false)
  const recentOrders = mockOrders.slice(0, 2).reverse()

  return (
    <div className="min-h-screen bg-background text-foreground pb-16">
      {/* Header */}
      <header className="px-3 pt-5 pb-3">
        <div className="flex items-start justify-between mb-2">
          <div className="flex items-start gap-2.5">
            <Avatar className="h-14 w-14">
              <AvatarImage src={user?.avatar || "/placeholder.svg"} alt={user?.username} />
              <AvatarFallback>{user?.username?.charAt(0).toUpperCase()}</AvatarFallback>
            </Avatar>
            <div className="pt-0.5">
              <p className="text-[10px] text-muted-foreground uppercase tracking-wider mb-0.5">Welcome Back</p>
              <h1 className="text-lg font-bold">{user?.username}</h1>
            </div>
          </div>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setShowNotification(!showNotification)}
            className="h-11 w-11 rounded-full border-2 border-border hover:bg-muted"
          >
            <Bell className="h-4 w-4 text-accent" />
          </Button>
        </div>
      </header>

      {/* Balance Card */}
      <div className="px-3 mb-4">
        <div className="bg-card/50 rounded-2xl border border-border p-4">
          <div className="flex items-start justify-between mb-3">
            <div>
              <p className="text-[10px] text-muted-foreground uppercase tracking-wider mb-1">Total Balance</p>
              <p className="text-3xl font-bold">
                <span className="text-accent">$</span>
                {mockWalletStats.totalBalance.toFixed(2)}
              </p>
            </div>
            <Button size="icon" className="h-11 w-11 rounded-full bg-accent hover:bg-accent/90 text-accent-foreground">
              <Plus className="h-5 w-5" />
            </Button>
          </div>

          <div className="flex items-center justify-between pt-2.5 border-t border-border">
            <div>
              <p className="text-[10px] text-muted-foreground uppercase tracking-wider mb-0.5">Pending</p>
              <p className="text-base font-semibold text-warning">${mockWalletStats.pendingAmount.toFixed(2)}</p>
            </div>
            <div className="text-right">
              <p className="text-[10px] text-muted-foreground uppercase tracking-wider mb-0.5">Profit</p>
              <p className="text-base font-semibold text-success">+${mockWalletStats.totalProfit.toFixed(2)}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="px-3 mb-4">
        <h2 className="text-base font-bold mb-2.5">Quick Actions</h2>
        <div className="grid grid-cols-3 gap-2.5">
          <button className="bg-card/50 border border-border rounded-xl p-3 flex flex-col items-center justify-center gap-2 hover:bg-card active:scale-95 transition-all">
            <div className="h-10 w-10 rounded-full bg-muted flex items-center justify-center">
              <Plus className="h-5 w-5 text-accent" />
            </div>
            <span className="text-[11px] font-medium text-center leading-tight">New Order</span>
          </button>

          <button className="bg-card/50 border border-border rounded-xl p-3 flex flex-col items-center justify-center gap-2 hover:bg-card active:scale-95 transition-all">
            <div className="h-10 w-10 rounded-full bg-muted flex items-center justify-center">
              <Grid2x2 className="h-5 w-5 text-chart-4" />
            </div>
            <span className="text-[11px] font-medium text-center leading-tight">Browse Services</span>
          </button>

          <button className="bg-card/50 border border-border rounded-xl p-3 flex flex-col items-center justify-center gap-2 hover:bg-card active:scale-95 transition-all">
            <div className="h-10 w-10 rounded-full bg-muted flex items-center justify-center">
              <Search className="h-5 w-5 text-warning" />
            </div>
            <span className="text-[11px] font-medium text-center leading-tight">Track Order</span>
          </button>
        </div>
      </div>

      {/* Recent Orders */}
      <div className="px-3 pb-3">
        <div className="flex items-center justify-between mb-2.5">
          <h2 className="text-base font-bold">Recent Orders</h2>
          <button className="text-accent text-xs font-medium hover:text-accent/80 active:text-accent">View All</button>
        </div>

        <div className="space-y-2.5">
          {recentOrders.map((order) => (
            <div key={order.id} className="bg-card/50 border border-border rounded-xl p-3">
              <div className="flex items-start justify-between mb-1.5">
                <h3 className="text-xs font-semibold pr-2 flex-1 line-clamp-1">{order.title}</h3>
                <Badge
                  className={`${getOrderStatusColor(order.status)} border-0 text-[10px] px-2 py-0.5 uppercase tracking-wider font-bold`}
                >
                  {order.status}
                </Badge>
              </div>
              <p className="text-[10px] text-muted-foreground mb-1.5">Order {order.orderNumber}</p>
              <div className="flex items-center justify-between pt-1.5 border-t border-border">
                <span className="text-[10px] text-muted-foreground">Total Amount</span>
                <span className="text-base font-bold text-accent">${order.amount.toFixed(2)}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      <BottomNav />
    </div>
  )
}

export default function DashboardPage() {
  return (
    <ProtectedRoute>
      <DashboardContent />
    </ProtectedRoute>
  )
}
