import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Shield, Menu, X, Home, Users, Building2, BarChart3, Settings } from "lucide-react"

export function Navigation() {
  const [isOpen, setIsOpen] = useState(false)

  const navItems = [
    { icon: Home, label: "Accueil", href: "#" },
    { icon: Users, label: "Utilisateurs", href: "#users" },
    { icon: Building2, label: "Propriétés", href: "#properties" },
    { icon: BarChart3, label: "Statistiques", href: "#stats" },
    { icon: Settings, label: "Paramètres", href: "#settings" },
  ]

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-lokaz-white/95 backdrop-blur-lg border-b border-border/20 shadow-lokaz-sm">
      <div className="container mx-auto px-6">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="bg-gradient-primary w-10 h-10 rounded-xl flex items-center justify-center">
              <Shield className="w-6 h-6 text-lokaz-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-lokaz-gray-dark">Lokaz</h1>
              <Badge variant="secondary" className="text-xs bg-lokaz-orange/10 text-lokaz-orange">
                Admin
              </Badge>
            </div>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-6">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="flex items-center gap-2 text-lokaz-gray-dark/70 hover:text-lokaz-orange transition-colors"
              >
                <item.icon className="w-4 h-4" />
                {item.label}
              </a>
            ))}
          </div>

          {/* Auth Buttons */}
          <div className="hidden md:flex items-center gap-3">
            <Button variant="outline" className="border-lokaz-orange text-lokaz-orange hover:bg-lokaz-orange/10">
              Se connecter
            </Button>
            <Button className="bg-gradient-primary">
              Dashboard
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <Button
            variant="ghost"
            size="sm"
            className="md:hidden"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </Button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden border-t border-border/20 py-4">
            <div className="space-y-3">
              {navItems.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  className="flex items-center gap-3 text-lokaz-gray-dark/70 hover:text-lokaz-orange transition-colors py-2"
                  onClick={() => setIsOpen(false)}
                >
                  <item.icon className="w-4 h-4" />
                  {item.label}
                </a>
              ))}
              <div className="pt-3 border-t border-border/20 space-y-2">
                <Button variant="outline" className="w-full border-lokaz-orange text-lokaz-orange">
                  Se connecter
                </Button>
                <Button className="w-full bg-gradient-primary">
                  Dashboard
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}