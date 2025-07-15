import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Shield, Mail, Lock, User, Phone, AlertCircle, CheckCircle } from "lucide-react"
import { supabase } from "@/lib/supabase"
import { useToast } from "@/hooks/use-toast"
import { useAuth } from "@/context/AuthContext"
import { useNavigate } from "react-router-dom"

type AuthMode = 'signin' | 'signup'

export function AuthForm() {
  const [mode, setMode] = useState<AuthMode>('signin')
  const [loading, setLoading] = useState(false)
  const [adminCount, setAdminCount] = useState<number | null>(null)
  const { toast } = useToast()
  const { setUser } = useAuth()
  const navigate = useNavigate()

  const [formData, setFormData] = useState({
    email: '',
    password: '',
    nom: '',
    prenom: '',
    telephone: '',
    type_utilisateur: 'admin'
  })

  // Vérifier le nombre d'admins existants
  const checkAdminCount = async () => {
    const { data, error } = await supabase
      .from('utilisateurs')
      .select('id')
      .eq('type_utilisateur', 'admin')
    
    if (!error) {
      setAdminCount(data.length)
    }
    return data?.length || 0
  }

  const handleSignUp = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    try {
      // Vérifier d'abord le nombre d'admins
      const currentAdminCount = await checkAdminCount()
      
      if (currentAdminCount >= 3) {
        toast({
          title: "Inscription refusée",
          description: "Le nombre maximum d'administrateurs (3) a été atteint.",
          variant: "destructive"
        })
        setLoading(false)
        return
      }

      // Insérer l'utilisateur dans la base de données
      const { data, error } = await supabase
        .from('utilisateurs')
        .insert([
          {
            nom: formData.nom,
            prenom: formData.prenom,
            email: formData.email,
            telephone: formData.telephone,
            type_utilisateur: formData.type_utilisateur,
            verifie: true,
            is_confirmed: true
          }
        ])
        .select()

      if (error) {
        throw error
      }

      toast({
        title: "Inscription réussie",
        description: `Compte administrateur créé avec succès. ${3 - currentAdminCount - 1} places restantes.`,
      })

      // Réinitialiser le formulaire
      setFormData({
        email: '',
        password: '',
        nom: '',
        prenom: '',
        telephone: '',
        type_utilisateur: 'admin'
      })

      // Mettre à jour le compteur
      await checkAdminCount()

    } catch (error: any) {
      toast({
        title: "Erreur d'inscription",
        description: error.message || "Une erreur est survenue lors de l'inscription.",
        variant: "destructive"
      })
    } finally {
      setLoading(false)
    }
  }

  const handleSignIn = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    try {
      const { data, error } = await supabase
        .from('utilisateurs')
        .select('*')
        .eq('email', formData.email)
        .eq('type_utilisateur', 'admin')
        .single()

      if (error || !data) {
        throw new Error("Identifiants invalides ou compte non autorisé")
      }

      toast({
        title: "Connexion réussie",
        description: `Bienvenue ${data.prenom} ${data.nom}`,
      })

      // Sauvegarder l'utilisateur et rediriger
      setUser(data)
      navigate("/dashboard")

    } catch (error: any) {
      toast({
        title: "Erreur de connexion",
        description: error.message || "Vérifiez vos identifiants.",
        variant: "destructive"
      })
    } finally {
      setLoading(false)
    }
  }

  // Charger le nombre d'admins au montage du composant
  useEffect(() => {
    checkAdminCount()
  }, [])

  return (
    <div className="min-h-screen bg-gradient-hero flex items-center justify-center p-6">
      <div className="w-full max-w-md">
        <Card className="bg-lokaz-white/95 backdrop-blur-lg border-lokaz-white/20 shadow-lokaz-lg">
          <CardHeader className="text-center pb-6">
            <div className="bg-gradient-primary w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <Shield className="w-8 h-8 text-lokaz-white" />
            </div>
            <CardTitle className="text-2xl font-bold text-lokaz-gray-dark">
              Dashboard Admin Lokaz
            </CardTitle>
            <CardDescription className="text-lokaz-gray-dark/70">
              {mode === 'signin' ? 'Connectez-vous à votre espace admin' : 'Créer un compte administrateur'}
            </CardDescription>
          </CardHeader>

          <CardContent className="space-y-6">
            {mode === 'signup' && adminCount !== null && (
              <Alert className={adminCount >= 3 ? "border-destructive bg-destructive/10" : "border-success bg-success/10"}>
                <AlertCircle className="h-4 w-4" />
                <AlertDescription>
                  {adminCount >= 3 
                    ? "Limite atteinte : 3/3 comptes administrateurs créés"
                    : `Places disponibles : ${3 - adminCount}/3 comptes administrateurs`
                  }
                </AlertDescription>
              </Alert>
            )}

            <form onSubmit={mode === 'signin' ? handleSignIn : handleSignUp} className="space-y-4">
              {mode === 'signup' && (
                <>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="prenom" className="flex items-center gap-2">
                        <User className="w-4 h-4" />
                        Prénom
                      </Label>
                      <Input
                        id="prenom"
                        value={formData.prenom}
                        onChange={(e) => setFormData({...formData, prenom: e.target.value})}
                        required
                        className="border-border/50"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="nom">Nom</Label>
                      <Input
                        id="nom"
                        value={formData.nom}
                        onChange={(e) => setFormData({...formData, nom: e.target.value})}
                        required
                        className="border-border/50"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="telephone" className="flex items-center gap-2">
                      <Phone className="w-4 h-4" />
                      Téléphone
                    </Label>
                    <Input
                      id="telephone"
                      value={formData.telephone}
                      onChange={(e) => setFormData({...formData, telephone: e.target.value})}
                      className="border-border/50"
                    />
                  </div>
                </>
              )}

              <div className="space-y-2">
                <Label htmlFor="email" className="flex items-center gap-2">
                  <Mail className="w-4 h-4" />
                  Email
                </Label>
                <Input
                  id="email"
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                  required
                  className="border-border/50"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="password" className="flex items-center gap-2">
                  <Lock className="w-4 h-4" />
                  Mot de passe
                </Label>
                <Input
                  id="password"
                  type="password"
                  value={formData.password}
                  onChange={(e) => setFormData({...formData, password: e.target.value})}
                  required
                  className="border-border/50"
                />
              </div>

              {mode === 'signup' && (
                <div className="space-y-2">
                  <Label>Type d'utilisateur</Label>
                  <div className="flex items-center gap-2">
                    <Badge variant="secondary" className="bg-lokaz-orange/10 text-lokaz-orange">
                      <Shield className="w-3 h-3 mr-1" />
                      Administrateur
                    </Badge>
                  </div>
                </div>
              )}

              <Button 
                type="submit" 
                className="w-full bg-gradient-primary hover:opacity-90" 
                disabled={loading || (mode === 'signup' && adminCount !== null && adminCount >= 3)}
              >
                {loading ? "Chargement..." : mode === 'signin' ? 'Se connecter' : 'Créer le compte'}
              </Button>
            </form>

            <div className="text-center pt-4 border-t border-border/50">
              <Button
                variant="ghost"
                onClick={() => setMode(mode === 'signin' ? 'signup' : 'signin')}
                className="text-lokaz-gray-dark/70 hover:text-lokaz-orange"
              >
                {mode === 'signin' 
                  ? "Créer un compte administrateur" 
                  : "Déjà un compte ? Se connecter"
                }
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}