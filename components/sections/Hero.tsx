import { Button } from "@/components/ui/button"
import Link from "next/link"

export function Hero() {
  return (
    <section className="container flex min-h-[calc(100vh-4rem)] flex-col items-center justify-center py-20">
      
      {/* Contenu principal */}
      <div className="flex flex-col items-center space-y-8 text-center">
        
        {/* Badge/Tag */}
        <div className="inline-flex items-center rounded-full border px-4 py-1.5 text-sm font-medium">
          👋 Bienvenue sur mon portfolio
        </div>

        {/* Titre principal */}
        <div className="space-y-4">
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl lg:text-7xl">
            Bonjour, je suis{" "}
            <span className="bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">
              Dylane G.
            </span>
          </h1>
          <p className="mx-auto max-w-[700px] text-lg text-muted-foreground sm:text-xl">
            Développeur Full Stack passionné par la création d'expériences web modernes, 
            performantes et accessibles.
          </p>
        </div>

        {/* Boutons CTA */}
        <div className="flex flex-col sm:flex-row gap-4">
          <Button size="lg" asChild>
            <Link href="#projets">Voir mes projets</Link>
          </Button>
          <Button size="lg" variant="outline" asChild>
            <Link href="#contact">Me contacter</Link>
          </Button>
        </div>

        {/* Stack tech (optionnel) */}
        <div className="pt-8">
          <p className="text-sm text-muted-foreground mb-4">Technologies que j'utilise</p>
          <div className="flex flex-wrap justify-center gap-3">
            <span className="px-3 py-1 text-sm border rounded-full">React</span>
            <span className="px-3 py-1 text-sm border rounded-full">Next.js</span>
            <span className="px-3 py-1 text-sm border rounded-full">TypeScript</span>
            <span className="px-3 py-1 text-sm border rounded-full">Tailwind CSS</span>
            <span className="px-3 py-1 text-sm border rounded-full">Node.js</span>
          </div>
        </div>

      </div>
    </section>
  )
}