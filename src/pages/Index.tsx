import { useState } from "react"
import { Navigation } from "@/components/Navigation"
import { Hero } from "@/components/Hero"
import { AuthForm } from "@/components/AuthForm"
import { Button } from "@/components/ui/button"

const Index = () => {
  const [showAuth, setShowAuth] = useState(false)

  if (showAuth) {
    return <AuthForm />
  }

  return (
    <div className="min-h-screen">
      <Navigation />
      <Hero />
      
      {/* Call to Action Section */}
      <div className="bg-lokaz-white py-16">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-lokaz-gray-dark mb-6">
            Prêt à commencer ?
          </h2>
          <p className="text-xl text-lokaz-gray-dark/70 mb-8 max-w-2xl mx-auto">
            Accédez dès maintenant à votre dashboard administrateur et prenez le contrôle 
            de votre plateforme Lokaz.
          </p>
          <Button 
            onClick={() => setShowAuth(true)}
            size="lg" 
            className="bg-gradient-primary px-8 py-4 text-lg font-semibold shadow-lokaz-orange"
          >
            Accéder à l'administration
          </Button>
        </div>
      </div>
    </div>
  );
};

export default Index;
