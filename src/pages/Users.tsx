import { useEffect, useState } from "react";
import { supabase, User as UserType } from "@/lib/supabase";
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

const STATUS_COLORS = {
  admin: "bg-lokaz-orange text-lokaz-white",
  proprietaire: "bg-lokaz-blue text-lokaz-white",
  locataire: "bg-lokaz-purple text-lokaz-white",
  actif: "bg-lokaz-green text-lokaz-white",
  inactif: "bg-lokaz-gray-dark text-lokaz-white",
  a_verifier: "bg-lokaz-orange text-lokaz-white",
};

const PAGE_SIZE = 10;

export default function UsersPage() {
  const [users, setUsers] = useState<UserType[]>([]);
  const [loading, setLoading] = useState(false);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState<string | null>(null);
  const [sortBy, setSortBy] = useState<string>("nom");
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("asc");
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);
  const { toast } = useToast();

  useEffect(() => {
    fetchUsers();
  }, [search, filter, sortBy, sortOrder, page]);

  async function fetchUsers() {
    setLoading(true);
    let query = supabase.from("utilisateurs").select("*", { count: "exact" });
    if (filter && filter !== "") query = query.eq("type_utilisateur", filter);
    if (search && search !== "") {
      query = query.or(
        `nom.ilike.%${search}%,prenom.ilike.%${search}%,email.ilike.%${search}%,telephone.ilike.%${search}%`
      );
    }
    query = query.order(sortBy, { ascending: sortOrder === "asc" });
    query = query.range((page - 1) * PAGE_SIZE, page * PAGE_SIZE - 1);
    const { data, error, count } = await query;
    if (!error && data) {
      setUsers(data);
      setTotal(count || 0);
    }
    setLoading(false);
  }

  function getStatusBadge(user: UserType) {
    if (!user.is_confirmed) return <Badge className={STATUS_COLORS.a_verifier}>À vérifier</Badge>;
    if (!user.verifie) return <Badge className={STATUS_COLORS.a_verifier}>Non vérifié</Badge>;
    return <Badge className={STATUS_COLORS[user.type_utilisateur as keyof typeof STATUS_COLORS]}>{user.type_utilisateur}</Badge>;
  }

  async function handleActivate(user: UserType) {
    await supabase.from("utilisateurs").update({ verifie: true }).eq("id", user.id);
    toast({ title: "Compte activé", description: `${user.nom} ${user.prenom} est maintenant actif.` });
    fetchUsers();
  }

  async function handleDeactivate(user: UserType) {
    await supabase.from("utilisateurs").update({ verifie: false }).eq("id", user.id);
    toast({ title: "Compte désactivé", description: `${user.nom} ${user.prenom} est maintenant inactif.` });
    fetchUsers();
  }

  async function handleDelete(user: UserType) {
    if (!window.confirm("Supprimer cet utilisateur ?")) return;
    await supabase.from("utilisateurs").delete().eq("id", user.id);
    toast({ title: "Utilisateur supprimé" });
    fetchUsers();
  }

  async function handleResetPassword(user: UserType) {
    toast({ title: "Mot de passe réinitialisé (simulation)", description: `Un nouveau mot de passe a été généré pour ${user.email}` });
  }

  function handleSort(col: string) {
    if (sortBy === col) {
      setSortOrder(sortOrder === "asc" ? "desc" : "asc");
    } else {
      setSortBy(col);
      setSortOrder("asc");
    }
  }

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4 text-lokaz-gray-dark">Utilisateurs</h1>
      <div className="flex gap-4 mb-4">
        <Input placeholder="Recherche (nom, prénom, email, téléphone)..." value={search} onChange={e => { setSearch(e.target.value); setPage(1); }} />
        <select className="border rounded px-2 py-1" value={filter ?? ''} onChange={e => { setFilter(e.target.value || null); setPage(1); }}>
          <option value="">Tous</option>
          <option value="admin">Admins</option>
          <option value="proprietaire">Propriétaires</option>
          <option value="locataire">Locataires</option>
        </select>
        <Button onClick={fetchUsers} disabled={loading}>Rechercher</Button>
      </div>
      <div className="overflow-x-auto">
        <Table className="min-w-[700px]">
          <TableHeader>
            <TableRow>
              <TableHead onClick={() => handleSort("nom")} className="cursor-pointer">Nom {sortBy === "nom" && (sortOrder === "asc" ? "▲" : "▼")}</TableHead>
              <TableHead onClick={() => handleSort("email")} className="cursor-pointer">Email {sortBy === "email" && (sortOrder === "asc" ? "▲" : "▼")}</TableHead>
              <TableHead onClick={() => handleSort("telephone")} className="cursor-pointer">Téléphone {sortBy === "telephone" && (sortOrder === "asc" ? "▲" : "▼")}</TableHead>
              <TableHead onClick={() => handleSort("type_utilisateur")} className="cursor-pointer">Type {sortBy === "type_utilisateur" && (sortOrder === "asc" ? "▲" : "▼")}</TableHead>
              <TableHead>Statut</TableHead>
              <TableHead>Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {users.map(user => (
              <TableRow key={user.id}>
                <TableCell>{user.nom} {user.prenom}</TableCell>
                <TableCell>{user.email}</TableCell>
                <TableCell>{user.telephone}</TableCell>
                <TableCell>{getStatusBadge(user)}</TableCell>
                <TableCell>{user.verifie ? <Badge className={STATUS_COLORS.actif}>Actif</Badge> : <Badge className={STATUS_COLORS.inactif}>Inactif</Badge>}</TableCell>
                <TableCell>
                  <div className="flex flex-wrap gap-2 justify-end md:justify-start">
                    {user.verifie ? (
                      <Button size="sm" variant="outline" onClick={() => handleDeactivate(user)}>Désactiver</Button>
                    ) : (
                      <Button size="sm" variant="outline" onClick={() => handleActivate(user)}>Activer</Button>
                    )}
                    <Button size="sm" variant="outline" onClick={() => handleResetPassword(user)}>Réinit. MDP</Button>
                    <Button size="sm" variant="destructive" onClick={() => handleDelete(user)}>Supprimer</Button>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
          <TableCaption>{users.length === 0 ? "Aucun utilisateur trouvé." : `${users.length} utilisateur(s)`}</TableCaption>
        </Table>
      </div>
      {/* Pagination */}
      <div className="flex justify-between items-center mt-4">
        <span>Page {page} / {Math.ceil(total / PAGE_SIZE) || 1}</span>
        <div className="flex gap-2">
          <Button size="sm" onClick={() => setPage(page - 1)} disabled={page === 1}>Précédent</Button>
          <Button size="sm" onClick={() => setPage(page + 1)} disabled={page * PAGE_SIZE >= total}>Suivant</Button>
        </div>
      </div>
    </div>
  );
} 