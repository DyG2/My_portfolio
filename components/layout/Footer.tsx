import Link from "next/link"

export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="border-t bg-background">
      <div className="container py-8 md:py-12">
        
        {/* Contenu principal du footer */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          {/* Section 1 : À propos */}
          <div className="space-y-3">
            <h3 className="text-lg font-semibold">Dylane G.</h3>
            <p className="text-sm text-muted-foreground">
              Développeur Full Stack passionné par la création d'expériences web modernes.
            </p>
          </div>

          {/* Section 2 : Navigation */}
          <div className="space-y-3">
            <h3 className="text-lg font-semibold">Navigation</h3>
            <nav className="flex flex-col space-y-2 text-sm">
              <Link href="#accueil" className="text-muted-foreground hover:text-primary transition-colors">
                Accueil
              </Link>
              <Link href="#projets" className="text-muted-foreground hover:text-primary transition-colors">
                Projets
              </Link>
              <Link href="#apropos" className="text-muted-foreground hover:text-primary transition-colors">
                À propos
              </Link>
              <Link href="#contact" className="text-muted-foreground hover:text-primary transition-colors">
                Contact
              </Link>
            </nav>
          </div>

          {/* Section 3 : Réseaux sociaux */}
          <div className="space-y-3">
            <h3 className="text-lg font-semibold">Me suivre</h3>
            <div className="flex flex-col space-y-2 text-sm">
              <a 
                href="https://github.com/ton-username" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-primary transition-colors"
              >
                GitHub
              </a>
              <a 
                href="https://linkedin.com/in/ton-profil" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-primary transition-colors"
              >
                LinkedIn
              </a>
              <a 
                href="https://twitter.com/ton-username" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-primary transition-colors"
              >
                Twitter
              </a>
            </div>
          </div>

        </div>

        {/* Séparateur */}
        <div className="border-t mt-8 pt-8">
          <p className="text-center text-sm text-muted-foreground">
            © {currentYear} Dylane G. Tous droits réservés.
          </p>
        </div>

      </div>
    </footer>
  )
}