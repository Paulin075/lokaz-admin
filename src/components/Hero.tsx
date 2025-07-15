import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ShieldCheck, Users, Building2, BarChart3, MessageSquare, Settings } from "lucide-react"
import { HouseCarousel } from "@/components/HouseCarousel"
import heroImage from "@/assets/lokaz-hero.jpg"

export function Hero() {
  return (
    <div className="relative min-h-screen bg-gradient-hero overflow-hidden">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-20" 
        style={{ backgroundImage: `url(${heroImage})` }}
      />
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,hsl(var(--lokaz-orange)/0.1),transparent_50%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_80%,hsl(var(--lokaz-blue)/0.1),transparent_50%)]" />
      
      <div className="relative z-10 container mx-auto px-6 pt-20 pb-16">
        {/* Header Section */}
        <div className="text-center mb-16">
          <Badge className="bg-lokaz-white/20 text-lokaz-white border-lokaz-white/30 mb-6 px-6 py-2 text-sm">
            <ShieldCheck className="w-4 h-4 mr-2" />
            Dashboard Admin Lokaz
          </Badge>
          
          <h1 className="text-5xl md:text-7xl font-bold text-lokaz-white mb-6 leading-tight">
            Gérez votre
            <span className="block bg-gradient-to-r from-lokaz-white to-lokaz-orange bg-clip-text text-transparent">
              plateforme Lokaz
            </span>
          </h1>
          
          <p className="text-xl md:text-2xl text-lokaz-white/90 max-w-3xl mx-auto mb-10 leading-relaxed">
            Interface d'administration complète pour superviser utilisateurs, propriétés, 
            réservations et statistiques de votre plateforme de location.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              size="lg" 
              className="bg-lokaz-white text-lokaz-orange hover:bg-lokaz-white/90 px-8 py-4 text-lg font-semibold shadow-lokaz-orange"
            >
              Accéder au Dashboard
            </Button>
            <Button 
              size="lg" 
              variant="outline" 
              className="border-lokaz-white/30 text-lokaz-white hover:bg-lokaz-white/10 px-8 py-4 text-lg"
            >
              En savoir plus
            </Button>
          </div>
        </div>

        {/* House Carousel */}
        <div className="mb-16">
          <h2 className="text-2xl md:text-3xl font-bold text-lokaz-white text-center mb-8">
            Découvrez nos propriétés
          </h2>
          <HouseCarousel />
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {features.map((feature, index) => (
            <div 
              key={index}
              className="bg-lokaz-white/10 backdrop-blur-lg rounded-2xl p-6 border border-lokaz-white/20 hover:bg-lokaz-white/15 transition-all duration-300 hover:scale-105 hover:shadow-lokaz-lg"
            >
              <div className="bg-lokaz-orange/20 w-14 h-14 rounded-xl flex items-center justify-center mb-4">
                <feature.icon className="w-7 h-7 text-lokaz-white" />
              </div>
              <h3 className="text-xl font-semibold text-lokaz-white mb-3">
                {feature.title}
              </h3>
              <p className="text-lokaz-white/80 leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>

        {/* Stats Section */}
        <div className="mt-20 text-center">
          <div className="bg-lokaz-white/10 backdrop-blur-lg rounded-3xl p-8 border border-lokaz-white/20 max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-lokaz-white mb-8">
              Plateforme de confiance
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {stats.map((stat, index) => (
                <div key={index} className="text-center">
                  <div className="text-3xl md:text-4xl font-bold text-lokaz-white mb-2">
                    {stat.value}
                  </div>
                  <div className="text-lokaz-white/80 text-sm">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

const features = [
  {
    icon: Users,
    title: "Gestion Utilisateurs",
    description: "Supervisez et modérez tous les utilisateurs de la plateforme avec des outils puissants."
  },
  {
    icon: Building2,
    title: "Propriétés & Réservations",
    description: "Gérez l'ensemble des propriétés et suivez toutes les réservations en temps réel."
  },
  {
    icon: BarChart3,
    title: "Statistiques Avancées",
    description: "Analysez les performances avec des tableaux de bord et graphiques détaillés."
  },
  {
    icon: MessageSquare,
    title: "Modération Messages",
    description: "Surveillez et modérez les communications entre utilisateurs."
  },
  {
    icon: ShieldCheck,
    title: "Sécurité Renforcée",
    description: "Système d'authentification sécurisé avec limitation d'accès admin."
  },
  {
    icon: Settings,
    title: "Configuration",
    description: "Personnalisez les paramètres de la plateforme selon vos besoins."
  }
]

const stats = [
  { value: "3", label: "Admins Max" },
  { value: "24/7", label: "Disponibilité" },
  { value: "100%", label: "Sécurisé" },
  { value: "∞", label: "Évolutif" }
]