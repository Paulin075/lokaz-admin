import { useState } from "react"
import { Outlet } from "react-router-dom"
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar"
import { AppSidebar } from "@/components/AppSidebar"
import { useAuth } from "@/context/AuthContext"

export function DashboardLayout() {
  const { user, setUser } = useAuth()

  const handleLogout = () => {
    setUser(null)
    window.location.href = "/"
  }

  return (
    <SidebarProvider defaultOpen>
      <div className="min-h-screen flex w-full bg-lokaz-gray-light">
        <AppSidebar onLogout={handleLogout} />
        
        <main className="flex-1 flex flex-col">
          {/* Top Header */}
          <header className="h-16 bg-lokaz-white border-b border-border/50 flex items-center px-6 gap-4">
            <SidebarTrigger className="hover:bg-lokaz-gray-light" />
            <div className="flex-1" />
            <div className="flex items-center gap-3">
              <div className="text-right">
                <p className="text-sm font-medium text-lokaz-gray-dark">
                  {user?.prenom} {user?.nom}
                </p>
                <p className="text-xs text-lokaz-gray-dark/70 capitalize">
                  {user?.type_utilisateur}
                </p>
              </div>
              <div className="w-8 h-8 bg-gradient-primary rounded-full flex items-center justify-center">
                <span className="text-sm font-semibold text-lokaz-white">
                  {user?.prenom?.charAt(0)}{user?.nom?.charAt(0)}
                </span>
              </div>
            </div>
          </header>

          {/* Page Content */}
          <div className="flex-1 overflow-auto">
            <Outlet />
          </div>
        </main>
      </div>
    </SidebarProvider>
  )
}