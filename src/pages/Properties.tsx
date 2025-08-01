import { useEffect, useState } from "react";
import { supabase, Chambre, User as UserType } from "@/lib/supabase";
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
  true: "bg-lokaz-green text-lokaz-white",
  false: "bg-lokaz-red text-lokaz-white",
  a_valider: "bg-lokaz-orange text-lokaz-white",
};

export default function PropertiesPage() {
  const [properties, setProperties] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [search, setSearch] = useState("");
  const [filterVille, setFilterVille] = useState<string | null>(null);
  const [filterStatut, setFilterStatut] = useState<string | null>(null);
  const [showDetail, setShowDetail] = useState(false);
  const [selectedProperty, setSelectedProperty] = useState<any | null>(null);
  const [owner, setOwner] = useState<any | null>(null);
  const { toast } = useToast();

  useEffect(() => {
    fetchProperties();
  }, [filterStatut]);

  async function fetchProperties() {
    setLoading(true);
    // On joint la table utilisateurs via id_proprietaire pour chaque chambre
    let query = supabase.from("chambres").select("*, proprietaire:utilisateurs!chambres_id_proprietaire_fkey(*)");
    if (filterVille) query = query.eq("ville", filterVille);
    if (filterStatut && filterStatut !== "") query = query.eq("disponible", filterStatut === "disponible");
    if (search && search !== "") query = query.ilike("adresse", `%${search}%`);
    const { data, error } = await query;
    if (!error && data) setProperties(data);
    setLoading(false);
  }

  function getStatusBadge(property: Chambre) {
    if (property.disponible) return <Badge className={STATUS_COLORS.true}>Disponible</Badge>;
    return <Badge className={STATUS_COLORS.false}>Indisponible</Badge>;
  }

  async function handleValidate(property: Chambre) {
    await supabase.from("chambres").update({ disponible: true }).eq("id", property.id);
    toast({ title: "Propriété validée" });
    fetchProperties();
  }

  async function handleDisable(property: Chambre) {
    await supabase.from("chambres").update({ disponible: false }).eq("id", property.id);
    toast({ title: "Propriété désactivée" });
    fetchProperties();
  }

  async function handleDelete(property: Chambre) {
    if (!window.confirm("Supprimer cette propriété ?")) return;
    await supabase.from("chambres").delete().eq("id", property.id);
    toast({ title: "Propriété supprimée" });
    fetchProperties();
  }

  function openDetail(property: any) {
    setSelectedProperty(property);
    setOwner(property.proprietaire);
    setShowDetail(true);
  }

  function closeDetail() {
    setShowDetail(false);
    setSelectedProperty(null);
    setOwner(null);
  }

  // Helper pour afficher une image Supabase Storage
  function getStorageUrl(bucket: string, path: string) {
    if (!path) return null;
    return `https://oxfagnwsqdzsujakzypy.supabase.co/storage/v1/object/public/${bucket}/${path}`;
  }

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4 text-lokaz-gray-dark">Propriétés</h1>
      <div className="flex gap-4 mb-4">
        <Input placeholder="Recherche par adresse..." value={search} onChange={e => setSearch(e.target.value)} />
        <Input placeholder="Ville..." value={filterVille ?? ''} onChange={e => setFilterVille(e.target.value || null)} />
        <select className="border rounded px-2 py-1" value={filterStatut ?? ''} onChange={e => setFilterStatut(e.target.value || null)}>
          <option value="">Tous statuts</option>
          <option value="disponible">Disponible</option>
          <option value="indisponible">Indisponible</option>
        </select>
        <Button onClick={fetchProperties} disabled={loading}>Rechercher</Button>
      </div>
      <div className="overflow-x-auto">
        <Table className="min-w-[900px]">
          <TableHeader>
            <TableRow>
              <TableHead>Numéro</TableHead>
              <TableHead>Adresse</TableHead>
              <TableHead>Ville</TableHead>
              <TableHead>Type</TableHead>
              <TableHead>Propriétaire</TableHead>
              <TableHead>Statut</TableHead>
              <TableHead>Prix (FCFA)</TableHead>
              <TableHead>Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {properties.map(property => (
              <TableRow key={property.id}>
                <TableCell>{property.numero_chambre || '-'}</TableCell>
                <TableCell>{property.adresse}</TableCell>
                <TableCell>{property.ville}</TableCell>
                <TableCell>{property.type_bien}</TableCell>
                <TableCell>
                  {property.proprietaire && property.proprietaire.nom && property.proprietaire.prenom
                    ? `${property.proprietaire.nom} ${property.proprietaire.prenom}`
                    : <span className="italic text-lokaz-gray-dark/60">Aucun propriétaire trouvé</span>}
                </TableCell>
                <TableCell>{getStatusBadge(property)}</TableCell>
                <TableCell>{property.prix ? property.prix.toLocaleString('fr-FR', { style: 'currency', currency: 'XOF' }) : '-'}</TableCell>
                <TableCell>
                  <div className="flex flex-wrap gap-2 justify-end md:justify-start">
                    <Button size="sm" variant="outline" onClick={() => openDetail(property)}>Vérifier</Button>
                    {property.disponible ? (
                      <Button size="sm" variant="outline" onClick={() => handleDisable(property)}>Désactiver</Button>
                    ) : (
                      <Button size="sm" variant="outline" onClick={() => handleValidate(property)}>Valider</Button>
                    )}
                    <Button size="sm" variant="destructive" onClick={() => handleDelete(property)}>Supprimer</Button>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
          <TableCaption>{properties.length === 0 ? "Aucune propriété trouvée." : `${properties.length} propriété(s)`}</TableCaption>
        </Table>
      </div>
      <Dialog open={showDetail} onOpenChange={closeDetail}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Vérification de la propriété</DialogTitle>
          </DialogHeader>
          {selectedProperty && (
            <div className="space-y-2">
              <div><b>Numéro :</b> {selectedProperty.numero_chambre || '-'}</div>
              <div><b>Adresse :</b> {selectedProperty.adresse}</div>
              <div><b>Ville :</b> {selectedProperty.ville}</div>
              <div><b>Type :</b> {selectedProperty.type_bien}</div>
              <div><b>Description :</b> {selectedProperty.description}</div>
              <div><b>Prix :</b> {selectedProperty.prix ? selectedProperty.prix.toLocaleString('fr-FR', { style: 'currency', currency: 'XOF' }) : '-'}</div>
              <div><b>Statut :</b> {selectedProperty.disponible ? 'Disponible' : 'Indisponible'}</div>
              <div><b>Photos :</b> {selectedProperty.photos && selectedProperty.photos.split(',').map((p: string, i: number) => (
                <img key={i} src={getStorageUrl('proprietes-images', p)} alt="photo" className="w-32 h-24 object-cover inline-block mr-2 rounded" />
              ))}</div>
              <hr />
              <div className="font-bold mt-2">Propriétaire</div>
              {owner && (
                <div className="space-y-1">
                  <div><b>Nom :</b> {owner.nom} {owner.prenom}</div>
                  <div><b>Email :</b> {owner.email}</div>
                  <div><b>Téléphone :</b> {owner.telephone}</div>
                  <div><b>Type :</b> {owner.type_utilisateur}</div>
                  <div><b>Carte d'identité :</b> {owner.carte_identite ? (
                    <a href={getStorageUrl('identity-documents', owner.carte_identite)} target="_blank" rel="noopener noreferrer" className="text-lokaz-blue underline">Visualiser</a>
                  ) : 'Non fournie'}</div>
                </div>
              )}
              {/* Ajoute ici d'autres infos utiles */}
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
} 