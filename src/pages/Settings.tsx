import { useState } from "react";
import { supabase } from "@/lib/supabase";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";

export default function SettingsPage() {
  const [settings, setSettings] = useState({ nom: "Lokaz", logo: "", couleur: "#ff9900", email: "", cgu: "", privacy: "" });
  const { toast } = useToast();

  function handleChange(e: any) {
    setSettings(s => ({ ...s, [e.target.name]: e.target.value }));
  }

  function handleSave() {
    // Ici tu pourrais sauvegarder dans une table "settings" ou autre
    toast({ title: "Paramètres sauvegardés (simulation)" });
  }

  return (
    <div className="p-6 space-y-6">
      <h1 className="text-2xl font-bold text-lokaz-gray-dark">Paramètres</h1>
      <Card>
        <CardHeader>
          <CardTitle>Configuration générale</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <Input name="nom" value={settings.nom} onChange={handleChange} placeholder="Nom de la plateforme" />
          <Input name="logo" value={settings.logo} onChange={handleChange} placeholder="URL du logo" />
          <Input name="couleur" value={settings.couleur} onChange={handleChange} type="color" />
          <Input name="email" value={settings.email} onChange={handleChange} placeholder="Email de contact" />
          <Button onClick={handleSave}>Sauvegarder</Button>
        </CardContent>
      </Card>
      <Card>
        <CardHeader>
          <CardTitle>CGU & Politique de confidentialité</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <textarea name="cgu" value={settings.cgu} onChange={handleChange} className="w-full border rounded p-2" rows={4} placeholder="Conditions Générales d'Utilisation" />
          <textarea name="privacy" value={settings.privacy} onChange={handleChange} className="w-full border rounded p-2" rows={4} placeholder="Politique de confidentialité" />
          <Button onClick={handleSave}>Sauvegarder</Button>
        </CardContent>
      </Card>
      <Card>
        <CardHeader>
          <CardTitle>Gestion des emails automatiques</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <Input placeholder="Modèle d'email de bienvenue" />
          <Input placeholder="Modèle d'email de notification" />
          <Button onClick={handleSave}>Sauvegarder</Button>
        </CardContent>
      </Card>
      <Card>
        <CardHeader>
          <CardTitle>Gestion des rôles administrateurs</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* Ici tu pourrais lister les admins, ajouter/supprimer */}
          <div className="text-lokaz-gray-dark/70">Gestion des admins à implémenter…</div>
        </CardContent>
      </Card>
    </div>
  );
} 