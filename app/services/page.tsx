"use client"

import { BottomNav } from "@/components/bottom-nav"
import { ProtectedRoute } from "@/components/protected-route"
import { Grid2x2, Smartphone, Tablet, Monitor, HardDrive, Wrench } from "lucide-react"
import { useState } from "react"

function ServicesContent() {
  const [selectedCategory, setSelectedCategory] = useState("all")

  const categories = [
    { id: "all", label: "All Services", icon: Grid2x2 },
    { id: "phone", label: "Phone", icon: Smartphone },
    { id: "tablet", label: "Tablet", icon: Tablet },
    { id: "computer", label: "Computer", icon: Monitor },
  ]

  const services = [
    {
      id: 1,
      title: "iPhone Premium Unlock",
      category: "phone",
      price: 259.98,
      duration: "24-48 hours",
      icon: Smartphone,
      color: "cyan",
    },
    {
      id: 2,
      title: "Samsung FRP Removal",
      category: "phone",
      price: 15.0,
      duration: "1-2 hours",
      icon: Smartphone,
      color: "purple",
    },
    {
      id: 3,
      title: "iPad Activation Lock",
      category: "tablet",
      price: 89.99,
      duration: "12-24 hours",
      icon: Tablet,
      color: "orange",
    },
    {
      id: 4,
      title: "MacBook Data Recovery",
      category: "computer",
      price: 199.99,
      duration: "48-72 hours",
      icon: HardDrive,
      color: "emerald",
    },
    {
      id: 5,
      title: "Android Network Unlock",
      category: "phone",
      price: 45.0,
      duration: "6-12 hours",
      icon: Smartphone,
      color: "cyan",
    },
    {
      id: 6,
      title: "Device Repair Service",
      category: "phone",
      price: 125.0,
      duration: "2-4 hours",
      icon: Wrench,
      color: "orange",
    },
  ]

  const filteredServices =
    selectedCategory === "all" ? services : services.filter((s) => s.category === selectedCategory)

  const getColorClasses = (color: string) => {
    switch (color) {
      case "cyan":
        return "bg-cyan-500/20 text-cyan-400"
      case "purple":
        return "bg-purple-500/20 text-purple-400"
      case "orange":
        return "bg-orange-500/20 text-orange-400"
      case "emerald":
        return "bg-emerald-500/20 text-emerald-400"
      default:
        return "bg-cyan-500/20 text-cyan-400"
    }
  }

  return (
    <div className="min-h-screen bg-[#0f1729] text-white pb-16">
      {/* Header */}
      <header className="px-3 pt-5 pb-3">
        <h1 className="text-2xl font-bold mb-4">Services</h1>

        {/* Category Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-hide">
          {categories.map((category) => {
            const Icon = category.icon
            return (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-semibold whitespace-nowrap transition-all ${
                  selectedCategory === category.id
                    ? "bg-cyan-400 text-slate-900"
                    : "bg-slate-800/50 text-slate-300 hover:bg-slate-800 active:scale-95"
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                {category.label}
              </button>
            )
          })}
        </div>
      </header>

      {/* Services Grid */}
      <div className="px-3 pb-3">
        <div className="grid grid-cols-1 gap-2.5">
          {filteredServices.map((service) => {
            const Icon = service.icon
            return (
              <button
                key={service.id}
                className="bg-slate-800/50 border border-slate-700/50 rounded-xl p-3 hover:bg-slate-800 active:scale-95 transition-all text-left"
              >
                <div className="flex items-start gap-3">
                  <div
                    className={`h-11 w-11 rounded-xl ${getColorClasses(service.color)} flex items-center justify-center flex-shrink-0`}
                  >
                    <Icon className="h-5 w-5" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="text-sm font-semibold mb-0.5 line-clamp-1">{service.title}</h3>
                    <div className="flex items-center gap-2 mb-1.5">
                      <span className="text-[10px] text-slate-400">{service.duration}</span>
                      <span className="text-[10px] text-slate-600">•</span>
                      <span className="text-[10px] text-slate-400 capitalize">{service.category}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-lg font-bold text-cyan-400">${service.price.toFixed(2)}</span>
                      <span className="text-[10px] text-cyan-400 font-semibold">Order Now →</span>
                    </div>
                  </div>
                </div>
              </button>
            )
          })}
        </div>
      </div>

      <BottomNav />
    </div>
  )
}

export default function ServicesPage() {
  return (
    <ProtectedRoute>
      <ServicesContent />
    </ProtectedRoute>
  )
}
