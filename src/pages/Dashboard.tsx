import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import { Users, Building2, Calendar, TrendingUp, AlertCircle, DollarSign } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"

export default function Dashboard() {
  const [stats, setStats] = useState({
    users: 0,
    usersLastMonth: 0,
    properties: 0,
    propertiesLastMonth: 0,
    reservations: 0,
    reservationsLastMonth: 0,
    revenus: 0,
    revenusLastMonth: 0,
    profilsAVerifier: 0,
    signalements: 0,
    reservationsEnAttente: 0,
  });

  useEffect(() => {
    fetchStats();
  }, []);

  async function fetchStats() {
    // Utilisateurs
    const { data: users, error: errUsers } = await supabase.from("utilisateurs").select("*");
    const { data: usersLastMonth } = await supabase.from("utilisateurs").select("*").gte("date_creation", getLastMonthDate());
    // Propriétés
    const { data: properties } = await supabase.from("chambres").select("*");
    const { data: propertiesLastMonth } = await supabase.from("chambres").select("*").gte("id", 0); // TODO: remplacer par date si dispo
    // Réservations
    const { data: reservations } = await supabase.from("reservations").select("*");
    const { data: reservationsLastMonth } = await supabase.from("reservations").select("*").gte("date_debut", getLastMonthDate());
    // Revenus (somme des factures payées)
    const { data: factures } = await supabase.from("factures").select("*").eq("statut_paiement", "payé");
    const revenus = factures?.reduce((acc, f) => acc + (f.total_a_payer || 0), 0) || 0;
    // Profils à vérifier
    const profilsAVerifier = users?.filter(u => !u.is_confirmed).length || 0;
    // Signalements (TODO: à adapter si table signalements)
    const { data: messages } = await supabase.from("messages").select("*");
    const signalements = messages?.filter(m => m.lu === false).length || 0;
    // Réservations en attente
    const reservationsEnAttente = reservations?.filter(r => r.statut === "en_attente").length || 0;

    setStats({
      users: users?.length || 0,
      usersLastMonth: usersLastMonth?.length || 0,
      properties: properties?.length || 0,
      propertiesLastMonth: propertiesLastMonth?.length || 0,
      reservations: reservations?.length || 0,
      reservationsLastMonth: reservationsLastMonth?.length || 0,
      revenus,
      revenusLastMonth: 0, // TODO: calcul revenus du mois dernier
      profilsAVerifier,
      signalements,
      reservationsEnAttente,
    });
  }

  function getLastMonthDate() {
    const d = new Date();
    d.setMonth(d.getMonth() - 1);
    return d.toISOString().split("T")[0];
  }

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
            <div className="text-2xl font-bold text-lokaz-gray-dark">{stats.users.toLocaleString()}</div>
            <p className="text-xs text-success">
              +{stats.usersLastMonth} depuis le mois dernier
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
            <div className="text-2xl font-bold text-lokaz-gray-dark">{stats.properties.toLocaleString()}</div>
            <p className="text-xs text-success">
              +{stats.propertiesLastMonth} depuis le mois dernier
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
            <div className="text-2xl font-bold text-lokaz-gray-dark">{stats.reservations.toLocaleString()}</div>
            <p className="text-xs text-success">
              +{stats.reservationsLastMonth} depuis le mois dernier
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
            <div className="text-2xl font-bold text-lokaz-gray-dark">{stats.revenus.toLocaleString('fr-FR', { style: 'currency', currency: 'XOF' })}</div>
            <p className="text-xs text-success">
              +{stats.revenusLastMonth} depuis le mois dernier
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
                <p className="font-medium text-lokaz-gray-dark">{stats.profilsAVerifier} profils à vérifier</p>
                <p className="text-sm text-lokaz-gray-dark/70">Nouveaux utilisateurs</p>
              </div>
              <Badge variant="secondary" className="bg-lokaz-orange/10 text-lokaz-orange">
                Urgent
              </Badge>
            </div>
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium text-lokaz-gray-dark">{stats.signalements} signalements en attente</p>
                <p className="text-sm text-lokaz-gray-dark/70">Messages et propriétés</p>
              </div>
              <Badge variant="secondary" className="bg-yellow-500/10 text-yellow-600">
                Modéré
              </Badge>
            </div>
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium text-lokaz-gray-dark">{stats.reservationsEnAttente} réservations en attente</p>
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
            {/* TODO: rendre ces stats dynamiques si possible */}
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