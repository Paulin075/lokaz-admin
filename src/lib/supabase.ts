import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://oxfagnwsqdzsujakzypy.supabase.co'
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im94ZmFnbndzcWR6c3VqYWt6eXB5Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTAwMjE3ODIsImV4cCI6MjA2NTU5Nzc4Mn0.2j01wz6ySK4p9MDlO8OhoN89OPc-p1tlVBWzKdkF7Z8'

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

// Types pour la base de données
export type User = {
  id: number
  nom: string
  prenom: string
  email: string
  telephone?: string
  type_utilisateur: 'admin' | 'proprietaire' | 'locataire'
  date_creation: string
  verifie: boolean
  is_confirmed: boolean
}

export type Chambre = {
  id: number
  numero_chambre?: string
  superficie_m2?: number
  description?: string
  prix?: number
  disponible: boolean
  photos?: string
  adresse?: string
  ville?: string
  type_propriete: string
  type_bien: string
  id_proprietaire: number
}

export type Reservation = {
  id: number
  id_locataire: number
  id_chambre: number
  date_debut: string
  date_fin: string
  statut: 'en_attente' | 'confirmee' | 'annulee' | 'terminee'
  mode_location: 'heure' | 'jour' | 'mois'
  total_a_payer?: number
}

export type Message = {
  id: number
  expediteur_id: number
  destinataire_id: number
  contenu: string
  date_envoi: string
  lu: boolean
}