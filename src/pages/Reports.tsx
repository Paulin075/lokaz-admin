import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import {
  Table,
  TableHeader,
  TableBody,
  TableHead,
  TableRow,
  TableCell,
  TableCaption,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";

export default function ReportsPage() {
  const [reports, setReports] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    fetchReports();
  }, []);

  async function fetchReports() {
    setLoading(true);
    // Supposons qu'il y a une table "signalements" avec type, cible_id, description, statut, date, etc.
    const { data, error } = await supabase.from("signalements").select("*, utilisateur:utilisateurs(nom,prenom,email), cible_utilisateur:utilisateurs(nom,prenom,email), cible_chambre:chambres(numero_chambre,adresse), cible_message:messages(contenu)");
    if (!error && data) setReports(data);
    setLoading(false);
  }

  async function handleSuspend(report: any) {
    // Suspendre l'utilisateur ou la cible signalée
    if (report.type === "utilisateur" && report.cible_id) {
      await supabase.from("utilisateurs").update({ verifie: false }).eq("id", report.cible_id);
      toast({ title: "Utilisateur suspendu" });
    }
    // Ajoute d'autres cas selon le type
    fetchReports();
  }

  async function handleDelete(report: any) {
    await supabase.from("signalements").delete().eq("id", report.id);
    toast({ title: "Signalement supprimé" });
    fetchReports();
  }

  async function handleContact(report: any) {
    // Ici, tu pourrais ouvrir un modal pour envoyer un message à l'utilisateur concerné
    toast({ title: "Fonction de contact à implémenter" });
  }

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4 text-lokaz-gray-dark">Signalements</h1>
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Type</TableHead>
            <TableHead>Cible</TableHead>
            <TableHead>Description</TableHead>
            <TableHead>Date</TableHead>
            <TableHead>Statut</TableHead>
            <TableHead>Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {reports.map(report => (
            <TableRow key={report.id}>
              <TableCell>{report.type}</TableCell>
              <TableCell>
                {report.type === "utilisateur" && report.cible_utilisateur ? `${report.cible_utilisateur.nom} ${report.cible_utilisateur.prenom}` : null}
                {report.type === "chambre" && report.cible_chambre ? `${report.cible_chambre.numero_chambre} - ${report.cible_chambre.adresse}` : null}
                {report.type === "message" && report.cible_message ? report.cible_message.contenu : null}
              </TableCell>
              <TableCell>{report.description}</TableCell>
              <TableCell>{report.date_signalement}</TableCell>
              <TableCell>{report.statut ? <Badge className="bg-lokaz-orange text-lokaz-white">{report.statut}</Badge> : null}</TableCell>
              <TableCell>
                <div className="flex flex-wrap gap-2 justify-end md:justify-start items-center">
                  <Button size="sm" variant="outline" onClick={() => handleSuspend(report)}>Suspendre</Button>
                  <Button size="sm" variant="outline" onClick={() => handleContact(report)}>Contacter</Button>
                  <Button size="sm" variant="destructive" onClick={() => handleDelete(report)}>Supprimer</Button>
                </div>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
        <TableCaption>{reports.length === 0 ? "Aucun signalement." : `${reports.length} signalement(s)`}</TableCaption>
      </Table>
      {/* TODO: logs d'activité admin à afficher ici si besoin */}
    </div>
  );
} 