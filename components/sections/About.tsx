import { Card, CardContent } from "@/components/ui/card"

export function About() {
  return (
    <section id="apropos" className="container py-20 md:py-32">
      
      {/* En-tête de section */}
      <div className="mx-auto max-w-[800px] text-center mb-16">
        <h2 className="text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl mb-4">
          À propos de moi
        </h2>
        <p className="text-lg text-muted-foreground">
          Développeur passionné en constante évolution
        </p>
      </div>

      <div className="grid gap-12 lg:grid-cols-2 items-center">
        
        {/* Colonne gauche - Photo/Avatar placeholder */}
        <div className="flex justify-center lg:justify-end">
          <div className="relative">
            <div className="w-64 h-64 rounded-full bg-gradient-to-br from-blue-600 to-cyan-600 flex items-center justify-center text-white text-6xl font-bold">
              DG
            </div>
            {/* On mettra une vraie photo plus tard */}
          </div>
        </div>

        {/* Colonne droite - Contenu */}
        <div className="space-y-6">
          
          <div className="space-y-4">
            <h3 className="text-2xl font-semibold">Qui suis-je ?</h3>
            <p className="text-muted-foreground leading-relaxed">
              Je suis un développeur full stack passionné par la création d'applications 
              web modernes et performantes. Mon approche combine design élégant, 
              code propre et expérience utilisateur optimale.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              Toujours en quête d'apprentissage, j'aime explorer de nouvelles 
              technologies et relever des défis techniques qui me permettent de 
              progresser continuellement.
            </p>
          </div>

          {/* Cards de compétences */}
          <div className="grid gap-4 sm:grid-cols-2 pt-4">
            
            <Card>
              <CardContent className="pt-6">
                <div className="space-y-2">
                  <div className="text-4xl">💻</div>
                  <h4 className="font-semibold">Frontend</h4>
                  <p className="text-sm text-muted-foreground">
                    React, Next.js, TypeScript, Tailwind CSS
                  </p>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="pt-6">
                <div className="space-y-2">
                  <div className="text-4xl">⚙️</div>
                  <h4 className="font-semibold">Backend</h4>
                  <p className="text-sm text-muted-foreground">
                    Node.js, Express, API REST, Bases de données
                  </p>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="pt-6">
                <div className="space-y-2">
                  <div className="text-4xl">🎨</div>
                  <h4 className="font-semibold">Design</h4>
                  <p className="text-sm text-muted-foreground">
                    UI/UX, Design Systems, Figma, Responsive
                  </p>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="pt-6">
                <div className="space-y-2">
                  <div className="text-4xl">🛠️</div>
                  <h4 className="font-semibold">Outils</h4>
                  <p className="text-sm text-muted-foreground">
                    Git, GitHub, VS Code, Vercel, Docker
                  </p>
                </div>
              </CardContent>
            </Card>

          </div>

        </div>

      </div>
    </section>
  )
}