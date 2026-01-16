"use client"

import { usePathname, useRouter } from "next/navigation"
import { BarChart3, FileText, Grid2x2, Wallet, Settings } from "lucide-react"
import { cn } from "@/lib/utils"

export function BottomNav() {
  const pathname = usePathname()
  const router = useRouter()

  const navItems = [
    { href: "/", icon: BarChart3, label: "Dashboard" },
    { href: "/orders", icon: FileText, label: "Orders" },
    { href: "/services", icon: Grid2x2, label: "Services" },
    { href: "/wallet", icon: Wallet, label: "Wallet" },
    { href: "/settings", icon: Settings, label: "Settings" },
  ]

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-card border-t border-border z-50">
      <div className="flex items-center justify-around px-1 py-2 max-w-md mx-auto">
        {navItems.map((item) => {
          const Icon = item.icon
          const isActive = pathname === item.href
          return (
            <button
              key={item.href}
              onClick={() => router.push(item.href)}
              className={cn(
                "flex flex-col items-center gap-0.5 transition-all min-w-0 flex-1 active:scale-90",
                isActive ? "text-accent" : "text-muted-foreground hover:text-foreground",
              )}
            >
              <Icon className="h-5 w-5" />
              <span className="text-[9px] font-medium">{item.label}</span>
            </button>
          )
        })}
      </div>
    </nav>
  )
}
