import { Users, Building2, Calendar, TrendingUp, AlertCircle, DollarSign } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"

export default function Dashboard() {
  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-lokaz-gray-dark">Tableau de bord</h1>
        <p className="text-lokaz-gray-dark/70 mt-1">
          Vue d'ensemble de votre plateforme Lokaz
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="border-lokaz-orange/20 hover:shadow-lokaz-sm transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-lokaz-gray-dark/70">
              Utilisateurs
            </CardTitle>
            <Users className="h-4 w-4 text-lokaz-orange" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-lokaz-gray-dark">1,234</div>
            <p className="text-xs text-success">
              +12% depuis le mois dernier
            </p>
          </CardContent>
        </Card>

        <Card className="border-lokaz-blue/20 hover:shadow-lokaz-sm transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-lokaz-gray-dark/70">
              Propriétés
            </CardTitle>
            <Building2 className="h-4 w-4 text-lokaz-blue" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-lokaz-gray-dark">567</div>
            <p className="text-xs text-success">
              +8% depuis le mois dernier
            </p>
          </CardContent>
        </Card>

        <Card className="border-purple-500/20 hover:shadow-lokaz-sm transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-lokaz-gray-dark/70">
              Réservations
            </CardTitle>
            <Calendar className="h-4 w-4 text-purple-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-lokaz-gray-dark">890</div>
            <p className="text-xs text-success">
              +23% depuis le mois dernier
            </p>
          </CardContent>
        </Card>

        <Card className="border-success/20 hover:shadow-lokaz-sm transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-lokaz-gray-dark/70">
              Revenus
            </CardTitle>
            <DollarSign className="h-4 w-4 text-success" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-lokaz-gray-dark">€45,230</div>
            <p className="text-xs text-success">
              +15% depuis le mois dernier
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Alerts & Activities */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <AlertCircle className="h-5 w-5 text-lokaz-orange" />
              Alertes récentes
            </CardTitle>
            <CardDescription>
              Actions nécessitant votre attention
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium text-lokaz-gray-dark">3 profils à vérifier</p>
                <p className="text-sm text-lokaz-gray-dark/70">Nouveaux utilisateurs</p>
              </div>
              <Badge variant="secondary" className="bg-lokaz-orange/10 text-lokaz-orange">
                Urgent
              </Badge>
            </div>
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium text-lokaz-gray-dark">5 signalements en attente</p>
                <p className="text-sm text-lokaz-gray-dark/70">Messages et propriétés</p>
              </div>
              <Badge variant="secondary" className="bg-yellow-500/10 text-yellow-600">
                Modéré
              </Badge>
            </div>
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium text-lokaz-gray-dark">12 réservations en attente</p>
                <p className="text-sm text-lokaz-gray-dark/70">Confirmations requises</p>
              </div>
              <Badge variant="secondary" className="bg-lokaz-blue/10 text-lokaz-blue">
                Normal
              </Badge>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="h-5 w-5 text-success" />
              Activité plateforme
            </CardTitle>
            <CardDescription>
              Performance et utilisation
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-lokaz-gray-dark/70">Taux d'occupation</span>
                <span className="font-medium text-lokaz-gray-dark">78%</span>
              </div>
              <Progress value={78} className="h-2" />
            </div>
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-lokaz-gray-dark/70">Satisfaction client</span>
                <span className="font-medium text-lokaz-gray-dark">92%</span>
              </div>
              <Progress value={92} className="h-2" />
            </div>
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-lokaz-gray-dark/70">Temps de réponse</span>
                <span className="font-medium text-lokaz-gray-dark">2.5h</span>
              </div>
              <Progress value={85} className="h-2" />
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}