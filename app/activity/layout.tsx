"use client"

import type React from "react"

import { useState } from "react"
import Link from "next/link"
import { Menu, X, ArrowLeft } from "lucide-react"

export default function ActivityLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <div className="flex min-h-screen bg-background">
      {/* Sidebar Navigation */}
      <aside
        className={`fixed inset-y-0 left-0 w-64 bg-sidebar text-sidebar-foreground p-8 transform transition-transform duration-300 z-40 ${
          mobileMenuOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"
        }`}
      >
        <div className="mb-12">
          <Link href="/" className="flex items-center gap-2 text-accent hover:text-accent/80 transition-colors mb-8">
            <ArrowLeft size={20} />
            <span className="text-sm font-semibold">Back Home</span>
          </Link>
          <h1 className="text-xl font-bold text-accent mb-2">Clean & Green Energy</h1>
        </div>

        <nav className="space-y-8">
          <div>
            <p className="text-xs font-semibold text-cyan-400 uppercase tracking-wider mb-4">Activities</p>
            <ul className="space-y-4">
              <li>
                <Link
                  href="/activity/tidal"
                  className="text-lg hover:text-accent transition-colors duration-200 block py-2 border-l-2 border-transparent hover:border-accent pl-3"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Activity 1
                </Link>
                <p className="text-xs text-cyan-400 pl-3 mt-1">Tidal Power Plant</p>
              </li>
              <li>
                <Link
                  href="/activity/biomass"
                  className="text-lg hover:text-accent transition-colors duration-200 block py-2 border-l-2 border-transparent hover:border-accent pl-3"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Activity 2
                </Link>
                <p className="text-xs text-cyan-400 pl-3 mt-1">Biomass Biogas</p>
              </li>
              <li>
                <Link
                  href="/activity/otec"
                  className="text-lg hover:text-accent transition-colors duration-200 block py-2 border-l-2 border-transparent hover:border-accent pl-3"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Activity 3
                </Link>
                <p className="text-xs text-cyan-400 pl-3 mt-1">OTEC System</p>
              </li>
            </ul>
          </div>
        </nav>

        <div className="absolute bottom-8 left-8 right-8">
          <p className="text-xs text-sidebar-foreground/50">© 2025 Clean Energy Portfolio</p>
        </div>
      </aside>

      {/* Mobile Menu Toggle */}
      <button
        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        className="fixed top-4 left-4 z-50 md:hidden bg-accent text-white p-2 rounded-lg"
      >
        {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
      </button>

      {/* Main Content */}
      <main className="flex-1 md:ml-64">{children}</main>
    </div>
  )
}
