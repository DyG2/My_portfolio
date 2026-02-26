import { ProjectCard } from "./ProjectCard"
import { projects } from "@/data/projects"

export function Projects() {
  // Séparer le projet phare des autres
  const featuredProject = projects.find(p => p.featured)
  const otherProjects = projects.filter(p => !p.featured)

  return (
    <section id="projets" className="container py-20 md:py-32 bg-muted/50">
      
      {/* En-tête */}
      <div className="mx-auto max-w-[800px] text-center mb-16">
        <h2 className="text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl mb-4">
          Mes projets
        </h2>
        <p className="text-lg text-muted-foreground">
          Découvrez mes réalisations et projets personnels
        </p>
      </div>

      {/* Projet phare en grand */}
      {featuredProject && (
        <div className="mb-16">
          <ProjectCard project={featuredProject} />
        </div>
      )}

      {/* Autres projets en grille */}
      {otherProjects.length > 0 && (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {otherProjects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      )}

    </section>
  )
}