"use client"

import { Edit2, Check, Moon, Sun, LogOut } from "lucide-react"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { BottomNav } from "@/components/bottom-nav"
import { ProtectedRoute } from "@/components/protected-route"
import { useAuth } from "@/contexts/auth-context"
import { useTheme } from "@/contexts/theme-context"
import { useState } from "react"
import { useRouter } from "next/navigation"

function SettingsContent() {
  const { user, logout } = useAuth()
  const { theme, toggleTheme } = useTheme()
  const router = useRouter()
  const [emailNotifications, setEmailNotifications] = useState(true)
  const [pushNotifications, setPushNotifications] = useState(true)

  const handleLogout = () => {
    logout()
    router.push("/login")
  }

  return (
    <div className="min-h-screen bg-background text-foreground pb-16">
      {/* Profile Card */}
      <div className="px-3 pt-5 pb-3">
        <div className="bg-card/50 rounded-2xl border border-border p-4">
          <div className="flex items-start gap-2.5">
            <Avatar className="h-14 w-14">
              <AvatarImage src={user?.avatar || "/placeholder.svg"} alt={user?.username} />
              <AvatarFallback>{user?.username?.charAt(0).toUpperCase()}</AvatarFallback>
            </Avatar>
            <div className="flex-1 min-w-0">
              <h2 className="text-lg font-bold mb-0.5">{user?.username}</h2>
              <p className="text-muted-foreground text-[10px] truncate mb-1.5">{user?.email}</p>
              <Badge className="bg-accent/20 text-accent border border-accent/30 px-2.5 py-0.5 text-[10px]">User</Badge>
            </div>
            <button className="bg-muted hover:bg-muted/80 active:scale-95 p-2 rounded-xl transition-all">
              <Edit2 className="h-4 w-4 text-accent" />
            </button>
          </div>
        </div>
      </div>

      {/* Appearance Section */}
      <div className="px-3 mb-3">
        <div className="bg-card/50 rounded-2xl border border-border p-4">
          <h3 className="text-base font-bold mb-3">Appearance</h3>

          <div className="space-y-3">
            {/* Theme Mode */}
            <div>
              <label className="text-muted-foreground text-[10px] mb-1.5 block">Theme Mode</label>
              <button
                onClick={toggleTheme}
                className="w-full bg-muted/50 rounded-xl p-3 flex items-center justify-between hover:bg-muted active:scale-95 transition-all"
              >
                <div className="flex items-center gap-2">
                  {theme === "dark" ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />}
                  <span className="text-sm font-medium capitalize">{theme}</span>
                </div>
                <Check className="h-4 w-4 text-accent" />
              </button>
            </div>

            {/* Accent Color */}
            <div>
              <label className="text-muted-foreground text-[10px] mb-1.5 block">Accent Color</label>
              <button className="w-full bg-muted/50 rounded-xl p-3 flex items-center justify-between hover:bg-muted">
                <div className="flex items-center gap-2">
                  <div className="h-5 w-5 rounded-lg bg-accent" />
                  <span className="text-sm font-medium">Cyan</span>
                </div>
                <Check className="h-4 w-4 text-accent" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Notifications Section */}
      <div className="px-3 mb-3">
        <div className="bg-card/50 rounded-2xl border border-border p-4">
          <h3 className="text-base font-bold mb-3">Notifications</h3>

          <div className="space-y-4">
            {/* Email Notifications */}
            <div>
              <div className="flex items-center justify-between mb-1">
                <h4 className="text-sm font-semibold">Email Notifications</h4>
                <button
                  onClick={() => setEmailNotifications(!emailNotifications)}
                  className={`relative w-11 h-6 rounded-full transition-colors ${
                    emailNotifications ? "bg-accent" : "bg-muted"
                  }`}
                >
                  <div
                    className={`absolute top-0.5 left-0.5 w-5 h-5 bg-background rounded-full transition-transform ${
                      emailNotifications ? "translate-x-5" : "translate-x-0"
                    }`}
                  />
                </button>
              </div>
              <p className="text-[10px] text-muted-foreground leading-relaxed">
                Receive order updates and system notifications via email
              </p>
            </div>

            {/* Push Notifications */}
            <div>
              <div className="flex items-center justify-between mb-1">
                <h4 className="text-sm font-semibold">Push Notifications</h4>
                <button
                  onClick={() => setPushNotifications(!pushNotifications)}
                  className={`relative w-11 h-6 rounded-full transition-colors ${
                    pushNotifications ? "bg-accent" : "bg-muted"
                  }`}
                >
                  <div
                    className={`absolute top-0.5 left-0.5 w-5 h-5 bg-background rounded-full transition-transform ${
                      pushNotifications ? "translate-x-5" : "translate-x-0"
                    }`}
                  />
                </button>
              </div>
              <p className="text-[10px] text-muted-foreground leading-relaxed">
                Get instant alerts for important events and updates
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Security & Access Section */}
      <div className="px-3 mb-3">
        <div className="bg-card/50 rounded-2xl border border-border p-4">
          <h3 className="text-base font-bold mb-3">Security & Access</h3>
          <button
            onClick={handleLogout}
            className="w-full bg-destructive/10 hover:bg-destructive/20 active:bg-destructive/30 border border-destructive/30 rounded-xl p-3 flex items-center justify-center gap-2 transition-all"
          >
            <LogOut className="h-4 w-4 text-destructive" />
            <span className="text-sm font-semibold text-destructive">Logout</span>
          </button>
        </div>
      </div>

      <BottomNav />
    </div>
  )
}

export default function SettingsPage() {
  return (
    <ProtectedRoute>
      <SettingsContent />
    </ProtectedRoute>
  )
}
