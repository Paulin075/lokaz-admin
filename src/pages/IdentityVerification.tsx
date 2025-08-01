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

export default function IdentityVerificationPage() {
  const [users, setUsers] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    fetchUsers();
  }, []);

  async function fetchUsers() {
    setLoading(true);
    const { data, error } = await supabase.from("utilisateurs").select("*").not("carte_identite", "is", null);
    if (!error && data) setUsers(data);
    setLoading(false);
  }

  function getStorageUrl(path: string) {
    if (!path) return null;
    return `https://oxfagnwsqdzsujakzypy.supabase.co/storage/v1/object/public/identity-documents/${path}`;
  }

  async function handleConfirm(user: any) {
    await supabase.from("utilisateurs").update({ verifie: true, is_confirmed: true }).eq("id", user.id);
    toast({ title: "Compte confirmé" });
    fetchUsers();
  }

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4 text-lokaz-gray-dark">Vérification d'identité</h1>
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Nom</TableHead>
            <TableHead>Email</TableHead>
            <TableHead>Téléphone</TableHead>
            <TableHead>Document</TableHead>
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
              <TableCell>
                {user.carte_identite ? (
                  <a href={getStorageUrl(user.carte_identite)} target="_blank" rel="noopener noreferrer" className="text-lokaz-blue underline">Visualiser</a>
                ) : 'Non fourni'}
              </TableCell>
              <TableCell>{user.verifie ? <Badge className="bg-lokaz-green text-lokaz-white">Vérifié</Badge> : <Badge className="bg-lokaz-orange text-lokaz-white">À vérifier</Badge>}</TableCell>
              <TableCell>
                <div className="flex flex-wrap gap-2 justify-end md:justify-start items-center">
                  {!user.verifie && (
                    <Button size="sm" onClick={() => handleConfirm(user)}>Confirmer</Button>
                  )}
                </div>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
        <TableCaption>{users.length === 0 ? "Aucun document à vérifier." : `${users.length} utilisateur(s) à vérifier`}</TableCaption>
      </Table>
    </div>
  );
} 