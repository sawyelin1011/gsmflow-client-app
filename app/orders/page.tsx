"use client"

import { Search, SlidersHorizontal } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { BottomNav } from "@/components/bottom-nav"
import { ProtectedRoute } from "@/components/protected-route"
import { mockOrders, getOrderStats, getOrderStatusColor } from "@/lib/mock-data"
import { useState } from "react"

function OrdersContent() {
  const [activeFilter, setActiveFilter] = useState("all")
  const [searchQuery, setSearchQuery] = useState("")

  const stats = getOrderStats(mockOrders)

  const filterTabs = [
    { id: "all", label: "All" },
    { id: "pending", label: "Pending" },
    { id: "processing", label: "Processing" },
    { id: "completed", label: "Completed" },
  ]

  const filteredOrders = mockOrders.filter((order) => {
    const matchesFilter = activeFilter === "all" || order.status === activeFilter
    const matchesSearch =
      searchQuery === "" ||
      order.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      order.orderNumber.toLowerCase().includes(searchQuery.toLowerCase())
    return matchesFilter && matchesSearch
  })

  return (
    <div className="min-h-screen bg-background text-foreground pb-16">
      {/* Header */}
      <header className="px-3 pt-5 pb-3">
        <h1 className="text-2xl font-bold mb-4">Orders</h1>

        {/* Stats Cards */}
        <div className="flex gap-2.5 overflow-x-auto pb-2 scrollbar-hide mb-4">
          <div className="bg-card/50 border-2 border-accent rounded-xl p-3 min-w-[100px]">
            <p className="text-muted-foreground text-[10px] mb-0.5">Total</p>
            <p className="text-3xl font-bold">{stats.total}</p>
          </div>
          <div className="bg-card/50 border border-border rounded-xl p-3 min-w-[100px]">
            <p className="text-muted-foreground text-[10px] mb-0.5">Pending</p>
            <p className="text-3xl font-bold">{stats.pending}</p>
          </div>
          <div className="bg-card/50 border border-border rounded-xl p-3 min-w-[100px]">
            <p className="text-muted-foreground text-[10px] mb-0.5">Processing</p>
            <p className="text-3xl font-bold">{stats.processing}</p>
          </div>
          <div className="bg-card/50 border border-border rounded-xl p-3 min-w-[100px]">
            <p className="text-muted-foreground text-[10px] mb-0.5">Completed</p>
            <p className="text-3xl font-bold">{stats.completed}</p>
          </div>
        </div>

        {/* Search Bar */}
        <div className="flex items-center gap-2">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search by Order ID or Service Name"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="bg-input border-border rounded-xl pl-9 pr-3 py-4 text-xs placeholder:text-muted-foreground"
            />
          </div>
          <button className="bg-card/50 border border-border rounded-xl p-3 hover:bg-card active:scale-95 transition-all">
            <SlidersHorizontal className="h-4 w-4 text-accent" />
          </button>
        </div>
      </header>

      {/* Filter Tabs */}
      <div className="px-3 mb-4">
        <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-hide">
          {filterTabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveFilter(tab.id)}
              className={`px-4 py-2 rounded-full text-xs font-semibold whitespace-nowrap transition-all ${
                activeFilter === tab.id
                  ? "bg-accent text-accent-foreground"
                  : "bg-card/50 text-muted-foreground hover:bg-card active:scale-95"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Orders List */}
      <div className="px-3 pb-3">
        <div className="space-y-2.5">
          {filteredOrders.map((order) => (
            <div key={order.id} className="bg-card/50 border border-border rounded-xl p-3">
              <div className="flex items-start justify-between mb-1.5">
                <h3 className="text-sm font-semibold pr-2 flex-1 line-clamp-2">{order.title}</h3>
                <Badge
                  className={`${getOrderStatusColor(order.status)} border-0 text-[10px] px-2 py-0.5 uppercase tracking-wider font-bold whitespace-nowrap`}
                >
                  {order.status}
                </Badge>
              </div>
              <p className="text-[10px] text-muted-foreground mb-2.5">{order.orderNumber}</p>
              <div className="flex items-center justify-between">
                <span
                  className={`text-lg font-bold ${
                    order.status === "completed"
                      ? "text-accent"
                      : order.status === "failed"
                        ? "text-destructive"
                        : "text-accent"
                  }`}
                >
                  ${order.amount.toFixed(2)}
                </span>
                <span className="text-[10px] text-muted-foreground">{order.date}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      <BottomNav />
    </div>
  )
}

export default function OrdersPage() {
  return (
    <ProtectedRoute>
      <OrdersContent />
    </ProtectedRoute>
  )
}
