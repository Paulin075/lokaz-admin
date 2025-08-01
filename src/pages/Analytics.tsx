import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";
// Utilise Chart.js ou recharts si déjà installé, sinon simple SVG/HTML

export default function AnalyticsPage() {
  const [stats, setStats] = useState<any>({});
  const [loading, setLoading] = useState(false);
  const [filter, setFilter] = useState({ start: "", end: "" });
  const { toast } = useToast();

  useEffect(() => {
    fetchStats();
  }, [filter]);

  async function fetchStats() {
    setLoading(true);
    // Récupérer tous les propriétaires avec leurs chambres et réservations
    const { data: proprietaires } = await supabase.from("utilisateurs").select("*, chambres:chambres(*, reservations:reservations(*), factures:factures(*))").eq("type_utilisateur", "proprietaire");
    setStats({ proprietaires });
    setLoading(false);
  }

  function exportCSV() {
    // Exporte les stats en CSV (exemple simple)
    let csv = "Type,Date,Montant\n";
    stats.factures?.forEach((f: any) => {
      csv += `Revenu,${f.date_facture},${f.total_a_payer}\n`;
    });
    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "statistiques.csv";
    a.click();
  }

  return (
    <div className="p-6 space-y-6">
      <h1 className="text-2xl font-bold text-lokaz-gray-dark">Statistiques</h1>
      <div className="flex gap-4 mb-4">
        <Input type="date" value={filter.start} onChange={e => setFilter(f => ({ ...f, start: e.target.value }))} />
        <Input type="date" value={filter.end} onChange={e => setFilter(f => ({ ...f, end: e.target.value }))} />
        <Button onClick={fetchStats} disabled={loading}>Filtrer</Button>
        <Button onClick={exportCSV} variant="outline">Exporter CSV</Button>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {stats.proprietaires?.map((proprio: any) => (
          <Card key={proprio.id}>
            <CardHeader>
              <CardTitle>{proprio.nom} {proprio.prenom} ({proprio.email})</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="mb-2 font-semibold">Chambres : {proprio.chambres?.length || 0}</div>
              <div className="mb-2">Réservations : {proprio.chambres?.reduce((acc: number, c: any) => acc + (c.reservations?.length || 0), 0)}</div>
              <div className="mb-2">Revenus : {
                proprio.chambres?.reduce((acc: number, c: any) => acc + (c.factures?.filter((f: any) => f.statut_paiement === 'payé').reduce((a: number, f: any) => a + (f.total_a_payer || 0), 0) || 0), 0).toLocaleString('fr-FR', { style: 'currency', currency: 'XOF' })
              }</div>
            </CardContent>
          </Card>
        ))}
      </div>
      {/* TODO: Ajouter graphiques dynamiques (ex: barres, lignes) avec Chart.js ou recharts */}
      <div className="mt-8">
        <h2 className="text-xl font-bold mb-2">Graphiques (à implémenter avec Chart.js ou recharts)</h2>
        <div className="bg-lokaz-gray-light rounded p-6 text-lokaz-gray-dark/60">Graphiques dynamiques ici…</div>
      </div>
    </div>
  );
} 