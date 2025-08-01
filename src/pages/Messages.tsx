import { useEffect, useState } from "react";
import { supabase, Message } from "@/lib/supabase";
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
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";

export default function MessagesPage() {
  const [messages, setMessages] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [search, setSearch] = useState("");
  const [showDetail, setShowDetail] = useState(false);
  const [selectedMessage, setSelectedMessage] = useState<any | null>(null);
  const [showSend, setShowSend] = useState(false);
  const [sendContent, setSendContent] = useState("");
  const [sendToAll, setSendToAll] = useState(true);
  const [users, setUsers] = useState<any[]>([]);
  const [selectedUser, setSelectedUser] = useState<string>("");
  const { toast } = useToast();

  useEffect(() => {
    fetchMessages();
    fetchUsers();
  }, []);

  async function fetchMessages() {
    setLoading(true);
    // Jointure explicite sur expediteur_id et destinataire_id
    let query = supabase.from("messages").select("*, expediteur:utilisateurs!messages_expediteur_id_fkey(*), destinataire:utilisateurs!messages_destinataire_id_fkey(*)");
    if (search && search !== "") {
      query = query.or(`expediteur.nom.ilike.%${search}%,expediteur.prenom.ilike.%${search}%,expediteur.email.ilike.%${search}%,destinataire.nom.ilike.%${search}%,destinataire.prenom.ilike.%${search}%,destinataire.email.ilike.%${search}%`);
    }
    const { data, error } = await query;
    if (!error && data) setMessages(data);
    setLoading(false);
  }

  async function fetchUsers() {
    const { data, error } = await supabase.from("utilisateurs").select("id, nom, prenom, email");
    if (!error && data) setUsers(data);
  }

  async function handleDelete(message: any) {
    if (!window.confirm("Supprimer ce message ?")) return;
    await supabase.from("messages").delete().eq("id", message.id);
    toast({ title: "Message supprimé" });
    fetchMessages();
  }

  function openDetail(message: any) {
    setSelectedMessage(message);
    setShowDetail(true);
  }

  function closeDetail() {
    setShowDetail(false);
    setSelectedMessage(null);
  }

  function openSend() {
    setShowSend(true);
    setSendContent("");
    setSendToAll(true);
    setSelectedUser("");
  }

  function closeSend() {
    setShowSend(false);
    setSendContent("");
    setSendToAll(true);
    setSelectedUser("");
  }

  async function handleSend() {
    if (!sendContent.trim()) return toast({ title: "Le message ne peut pas être vide." });
    if (sendToAll) {
      // Envoi à tous les utilisateurs
      for (const user of users) {
        await supabase.from("messages").insert({
          expediteur_id: 1, // TODO: remplacer par l'ID de l'admin connecté
          destinataire_id: user.id,
          contenu: sendContent,
        });
      }
      toast({ title: "Message envoyé à tous les utilisateurs." });
    } else if (selectedUser) {
      await supabase.from("messages").insert({
        expediteur_id: 1, // TODO: remplacer par l'ID de l'admin connecté
        destinataire_id: selectedUser,
        contenu: sendContent,
      });
      toast({ title: "Message envoyé à l'utilisateur." });
    }
    closeSend();
    fetchMessages();
  }

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4 text-lokaz-gray-dark">Messages</h1>
      <div className="flex gap-4 mb-4">
        <Input placeholder="Recherche (nom, prénom, email)..." value={search} onChange={e => setSearch(e.target.value)} />
        <Button onClick={fetchMessages} disabled={loading}>Rechercher</Button>
        <Button onClick={openSend} variant="outline">Nouveau message</Button>
      </div>
      <div className="overflow-x-auto">
        <Table className="min-w-[900px]">
          <TableHeader>
            <TableRow>
              <TableHead>Expéditeur</TableHead>
              <TableHead>Destinataire</TableHead>
              <TableHead>Date</TableHead>
              <TableHead>Lu</TableHead>
              <TableHead>Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {messages.map(message => (
              <TableRow key={message.id}>
                <TableCell>{message.expediteur ? `${message.expediteur.nom} ${message.expediteur.prenom}` : '-'}</TableCell>
                <TableCell>{message.destinataire ? `${message.destinataire.nom} ${message.destinataire.prenom}` : '-'}</TableCell>
                <TableCell>{message.date_envoi}</TableCell>
                <TableCell>{message.lu ? 'Oui' : 'Non'}</TableCell>
                <TableCell>
                  <div className="flex flex-wrap gap-2 justify-end md:justify-start">
                    <Button size="sm" variant="outline" onClick={() => openDetail(message)}>Voir</Button>
                    <Button size="sm" variant="destructive" onClick={() => handleDelete(message)}>Supprimer</Button>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
          <TableCaption>{messages.length === 0 ? "Aucun message trouvé." : `${messages.length} message(s)`}</TableCaption>
        </Table>
      </div>
      {/* Modal détail message */}
      <Dialog open={showDetail} onOpenChange={closeDetail}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Contenu du message</DialogTitle>
          </DialogHeader>
          {selectedMessage && (
            <div className="space-y-2">
              <div><b>Expéditeur :</b> {selectedMessage.expediteur ? `${selectedMessage.expediteur.nom} ${selectedMessage.expediteur.prenom} (${selectedMessage.expediteur.email})` : '-'}</div>
              <div><b>Destinataire :</b> {selectedMessage.destinataire ? `${selectedMessage.destinataire.nom} ${selectedMessage.destinataire.prenom} (${selectedMessage.destinataire.email})` : '-'}</div>
              <div><b>Date :</b> {selectedMessage.date_envoi}</div>
              <div><b>Lu :</b> {selectedMessage.lu ? 'Oui' : 'Non'}</div>
              <div><b>Contenu :</b> {selectedMessage.contenu}</div>
            </div>
          )}
        </DialogContent>
      </Dialog>
      {/* Modal envoi message */}
      <Dialog open={showSend} onOpenChange={closeSend}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Envoyer un message</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <label className="flex items-center gap-2">
                <input type="checkbox" checked={sendToAll} onChange={e => setSendToAll(e.target.checked)} />
                Envoyer à tous les utilisateurs
              </label>
              {!sendToAll && (
                <select className="border rounded px-2 py-1 mt-2" value={selectedUser} onChange={e => setSelectedUser(e.target.value)}>
                  <option value="">Sélectionner un utilisateur</option>
                  {users.map(u => (
                    <option key={u.id} value={u.id}>{u.nom} {u.prenom} ({u.email})</option>
                  ))}
                </select>
              )}
            </div>
            <textarea className="w-full border rounded p-2" rows={4} placeholder="Votre message..." value={sendContent} onChange={e => setSendContent(e.target.value)} />
            <Button onClick={handleSend}>Envoyer</Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
} 