// Mock data utilities for demo purposes

export interface User {
  id: string
  name: string
  email: string
  avatar: string
  role: "User" | "Admin"
}

export interface Order {
  id: string
  orderNumber: string
  title: string
  status: "pending" | "processing" | "completed" | "failed"
  amount: number
  date: string
  timestamp: string
}

export interface Transaction {
  id: string
  type: "order_payment" | "deposit" | "refund"
  amount: number
  status: "success" | "pending" | "failed"
  date: string
  timestamp: string
}

export interface WalletStats {
  totalBalance: number
  pendingAmount: number
  totalSpent: number
  totalProfit: number
}

// Mock user data
export const mockUser: User = {
  id: "1",
  name: "Marcus Reynolds",
  email: "m.reynolds@tech-services.com",
  avatar: "/images/1000031703.jpg",
  role: "User",
}

// Mock wallet stats
export const mockWalletStats: WalletStats = {
  totalBalance: 141.62,
  pendingAmount: 0.0,
  totalSpent: 640.98,
  totalProfit: 0.0,
}

// Mock orders
export const mockOrders: Order[] = [
  {
    id: "1",
    orderNumber: "#1",
    title: "iPhone 14/15 Premium Unlock Service",
    status: "completed",
    amount: 259.98,
    date: "Jan 12, 2026",
    timestamp: "04:27",
  },
  {
    id: "9",
    orderNumber: "#9",
    title: "iPhone 14/15 Premium Unlock - Express",
    status: "failed",
    amount: 389.97,
    date: "Jan 12, 2026",
    timestamp: "04:27",
  },
  {
    id: "13",
    orderNumber: "#13",
    title: "Samsung FRP Remote Removal Service",
    status: "pending",
    amount: 15.0,
    date: "Jan 14, 2026",
    timestamp: "21:49",
  },
]

// Mock transactions
export const mockTransactions: Transaction[] = [
  {
    id: "1",
    type: "order_payment",
    amount: 259.98,
    status: "success",
    date: "Jan 12",
    timestamp: "04:27",
  },
  {
    id: "2",
    type: "order_payment",
    amount: 389.97,
    status: "success",
    date: "Jan 12",
    timestamp: "04:27",
  },
  {
    id: "3",
    type: "deposit",
    amount: 500.0,
    status: "success",
    date: "Jan 12",
    timestamp: "04:27",
  },
  {
    id: "4",
    type: "order_payment",
    amount: 15.0,
    status: "success",
    date: "Jan 14",
    timestamp: "21:49",
  },
]

// Helper functions
export function getOrderStatusColor(status: Order["status"]) {
  switch (status) {
    case "completed":
      return "bg-emerald-500/20 text-emerald-400"
    case "pending":
      return "bg-orange-500/20 text-orange-400"
    case "processing":
      return "bg-blue-500/20 text-blue-400"
    case "failed":
      return "bg-red-500/20 text-red-400"
  }
}

export function getOrderStats(orders: Order[]) {
  return {
    total: orders.length,
    pending: orders.filter((o) => o.status === "pending").length,
    processing: orders.filter((o) => o.status === "processing").length,
    completed: orders.filter((o) => o.status === "completed").length,
  }
}
