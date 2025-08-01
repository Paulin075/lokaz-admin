import { useState } from "react"
import { 
  Home, 
  Users, 
  Building2, 
  Calendar, 
  MessageSquare, 
  AlertTriangle, 
  BarChart3, 
  Settings,
  Shield,
  LogOut
} from "lucide-react"
import { NavLink, useLocation } from "react-router-dom"
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarHeader,
  SidebarFooter,
  useSidebar,
} from "@/components/ui/sidebar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"

const navigationItems = [
  { title: "Tableau de bord", url: "/dashboard", icon: Home },
  { title: "Utilisateurs", url: "/dashboard/users", icon: Users },
  { title: "Propriétés", url: "/dashboard/properties", icon: Building2 },
  { title: "Réservations", url: "/dashboard/reservations", icon: Calendar },
  { title: "Messages", url: "/dashboard/messages", icon: MessageSquare },
  { title: "Signalements", url: "/dashboard/reports", icon: AlertTriangle },
  { title: "Statistiques", url: "/dashboard/analytics", icon: BarChart3 },
  { title: "Vérification d'identité", url: "/dashboard/identity-verification", icon: Shield },
  { title: "Paramètres", url: "/dashboard/settings", icon: Settings },
]

interface AppSidebarProps {
  onLogout?: () => void
}

export function AppSidebar({ onLogout }: AppSidebarProps) {
  const { state } = useSidebar()
  const location = useLocation()
  const currentPath = location.pathname
  const collapsed = state === "collapsed"

  const isActive = (path: string) => currentPath === path || currentPath.startsWith(path + '/')

  const getNavCls = ({ isActive }: { isActive: boolean }) =>
    isActive 
      ? "bg-lokaz-orange/20 text-lokaz-orange border-r-4 border-lokaz-orange font-bold shadow-md scale-105 transition-all duration-200"
      : "hover:bg-lokaz-gray-light/50 text-lokaz-gray-dark/80 hover:text-lokaz-gray-dark transition-all duration-200";

  return (
    <Sidebar
      className={collapsed ? "w-14" : "w-64"}
      collapsible="icon"
    >
      <SidebarHeader className="p-4 border-b border-border/50">
        <div className="flex items-center gap-3">
          <div className="bg-gradient-primary w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0">
            <Shield className="w-6 h-6 text-lokaz-white" />
          </div>
          {!collapsed && (
            <div>
              <h1 className="text-lg font-bold text-lokaz-gray-dark">Lokaz</h1>
              <Badge variant="secondary" className="text-xs bg-lokaz-orange/10 text-lokaz-orange">
                Admin Dashboard
              </Badge>
            </div>
          )}
        </div>
      </SidebarHeader>

      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel className={collapsed ? "sr-only" : ""}>
            Navigation
          </SidebarGroupLabel>

          <SidebarGroupContent>
            <SidebarMenu>
              {navigationItems.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild>
                    <NavLink 
                      to={item.url} 
                      end={item.url === '/dashboard'}
                      className={({ isActive }) => getNavCls({ isActive })}
                    >
                      <item.icon className={`h-5 w-5 flex-shrink-0 ${isActive(item.url) ? 'animate-spin-slow' : ''}`} />
                      {!collapsed && <span className="ml-3">{item.title}</span>}
                    </NavLink>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter className="p-4 border-t border-border/50">
        <Button
          variant="ghost"
          onClick={onLogout}
          className="w-full justify-start text-lokaz-gray-dark/70 hover:text-destructive hover:bg-destructive/10"
        >
          <LogOut className="h-4 w-4" />
          {!collapsed && <span className="ml-3">Déconnexion</span>}
        </Button>
      </SidebarFooter>
    </Sidebar>
  )
}