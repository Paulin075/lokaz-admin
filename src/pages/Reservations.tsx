import { useEffect, useState } from "react";
import { supabase, Reservation } from "@/lib/supabase";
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
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";

const STATUS_COLORS = {
  en_attente: "bg-lokaz-orange text-lokaz-white",
  confirmee: "bg-lokaz-green text-lokaz-white",
  annulee: "bg-lokaz-red text-lokaz-white",
  terminee: "bg-lokaz-blue text-lokaz-white",
};

export default function ReservationsPage() {
  const [reservations, setReservations] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [search, setSearch] = useState("");
  const [filterStatut, setFilterStatut] = useState<string | null>(null);
  const [showDetail, setShowDetail] = useState(false);
  const [selectedReservation, setSelectedReservation] = useState<any | null>(null);
  const { toast } = useToast();

  useEffect(() => {
    fetchReservations();
  }, [filterStatut]);

  async function fetchReservations() {
    setLoading(true);
    // Jointure explicite sur la clé étrangère id_chambre et id_proprietaire
    let query = supabase.from("reservations").select(`*, locataire:utilisateurs(*), chambre:chambres(*, proprietaire:utilisateurs!chambres_id_proprietaire_fkey(*))`);
    if (filterStatut && filterStatut !== "") query = query.eq("statut", filterStatut);
    if (search && search !== "") query = query.ilike("id", `%${search}%`);
    const { data, error } = await query;
    if (!error && data) setReservations(data);
    setLoading(false);
  }

  async function handleChangeStatut(reservation: any, statut: string) {
    await supabase.from("reservations").update({ statut }).eq("id", reservation.id);
    toast({ title: `Statut changé en ${statut}` });
    fetchReservations();
  }

  async function handleDelete(reservation: any) {
    if (!window.confirm("Supprimer cette réservation ?")) return;
    await supabase.from("reservations").delete().eq("id", reservation.id);
    toast({ title: "Réservation supprimée" });
    fetchReservations();
  }

  function openDetail(reservation: any) {
    setSelectedReservation(reservation);
    setShowDetail(true);
  }

  function closeDetail() {
    setShowDetail(false);
    setSelectedReservation(null);
  }

  function getStatusBadge(statut: string) {
    return <Badge className={STATUS_COLORS[statut as keyof typeof STATUS_COLORS]}>{statut}</Badge>;
  }

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4 text-lokaz-gray-dark">Réservations</h1>
      <div className="flex gap-4 mb-4">
        <Input placeholder="Recherche par ID..." value={search} onChange={e => setSearch(e.target.value)} />
        <select className="border rounded px-2 py-1" value={filterStatut ?? ''} onChange={e => setFilterStatut(e.target.value || null)}>
          <option value="">Tous statuts</option>
          <option value="en_attente">En attente</option>
          <option value="confirmee">Confirmée</option>
          <option value="annulee">Annulée</option>
          <option value="terminee">Terminée</option>
        </select>
        <Button onClick={fetchReservations} disabled={loading}>Rechercher</Button>
      </div>
      <div className="overflow-x-auto">
        <Table className="min-w-[1000px]">
          <TableHeader>
            <TableRow>
              <TableHead>ID</TableHead>
              <TableHead>Locataire</TableHead>
              <TableHead>Propriétaire</TableHead>
              <TableHead>Chambre</TableHead>
              <TableHead>Dates</TableHead>
              <TableHead>Statut</TableHead>
              <TableHead>Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {reservations.map(reservation => (
              <TableRow key={reservation.id}>
                <TableCell>{reservation.id}</TableCell>
                <TableCell>{reservation.locataire ? `${reservation.locataire.nom} ${reservation.locataire.prenom}` : '-'}</TableCell>
                <TableCell>
                  {reservation.chambre && reservation.chambre.proprietaire && reservation.chambre.proprietaire.nom && reservation.chambre.proprietaire.prenom
                    ? `${reservation.chambre.proprietaire.nom} ${reservation.chambre.proprietaire.prenom}`
                    : <span className="italic text-lokaz-gray-dark/60">Aucun propriétaire trouvé</span>}
                </TableCell>
                <TableCell>
                  {reservation.chambre && reservation.chambre.numero_chambre && reservation.chambre.adresse
                    ? `${reservation.chambre.numero_chambre} - ${reservation.chambre.adresse}`
                    : <span className="italic text-lokaz-gray-dark/60">Aucune chambre trouvée</span>}
                </TableCell>
                <TableCell>{reservation.date_debut} → {reservation.date_fin}</TableCell>
                <TableCell>{getStatusBadge(reservation.statut)}</TableCell>
                <TableCell>
                  <div className="flex flex-wrap gap-2 justify-end md:justify-start">
                    <Button size="sm" variant="outline" onClick={() => openDetail(reservation)}>Détail</Button>
                    <Button size="sm" variant="outline" onClick={() => handleChangeStatut(reservation, 'annulee')}>Annuler</Button>
                    <Button size="sm" variant="outline" onClick={() => handleChangeStatut(reservation, 'confirmee')}>Confirmer</Button>
                    <Button size="sm" variant="outline" onClick={() => handleChangeStatut(reservation, 'terminee')}>Terminer</Button>
                    <Button size="sm" variant="destructive" onClick={() => handleDelete(reservation)}>Supprimer</Button>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
          <TableCaption>{reservations.length === 0 ? "Aucune réservation trouvée." : `${reservations.length} réservation(s)`}</TableCaption>
        </Table>
      </div>
      <Dialog open={showDetail} onOpenChange={closeDetail}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Détail de la réservation</DialogTitle>
          </DialogHeader>
          {selectedReservation && (
            <div className="space-y-2">
              <div><b>ID :</b> {selectedReservation.id}</div>
              <div><b>Locataire :</b> {selectedReservation.locataire ? `${selectedReservation.locataire.nom} ${selectedReservation.locataire.prenom} (${selectedReservation.locataire.email}, ${selectedReservation.locataire.telephone})` : '-'}</div>
              <div><b>Propriétaire :</b> {selectedReservation.chambre && selectedReservation.chambre.proprietaire && selectedReservation.chambre.proprietaire.nom && selectedReservation.chambre.proprietaire.prenom
                ? `${selectedReservation.chambre.proprietaire.nom} ${selectedReservation.chambre.proprietaire.prenom} (${selectedReservation.chambre.proprietaire.email}, ${selectedReservation.chambre.proprietaire.telephone})`
                : <span className="italic text-lokaz-gray-dark/60">Aucun propriétaire trouvé</span>}
              </div>
              <div><b>Chambre :</b> {selectedReservation.chambre && selectedReservation.chambre.numero_chambre && selectedReservation.chambre.adresse
                ? `${selectedReservation.chambre.numero_chambre} - ${selectedReservation.chambre.adresse}`
                : <span className="italic text-lokaz-gray-dark/60">Aucune chambre trouvée</span>}
              </div>
              <div><b>Description chambre :</b> {selectedReservation.chambre?.description || '-'}</div>
              <div><b>Prix :</b> {selectedReservation.chambre?.prix ? selectedReservation.chambre.prix.toLocaleString('fr-FR', { style: 'currency', currency: 'XOF' }) : '-'}</div>
              <div><b>Dates :</b> {selectedReservation.date_debut} → {selectedReservation.date_fin}</div>
              <div><b>Statut :</b> {selectedReservation.statut}</div>
              <div><b>Mode location :</b> {selectedReservation.mode_location}</div>
              <div><b>Total à payer :</b> {selectedReservation.total_a_payer ? selectedReservation.total_a_payer.toLocaleString('fr-FR', { style: 'currency', currency: 'XOF' }) : '-'}</div>
              {/* Ajoute ici d'autres infos utiles */}
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
} 