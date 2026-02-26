import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"
import type { Project } from "@/data/projects"

interface ProjectCardProps {
  project: Project
}

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <Card className="flex flex-col overflow-hidden">
      
      {/* Image placeholder */}
      <div className="h-48 bg-gradient-to-br from-blue-600 to-cyan-600 flex items-center justify-center text-white text-4xl font-bold">
        {project.title.charAt(0)}
      </div>

      <CardHeader>
        <div className="flex items-start justify-between">
          <CardTitle className="text-xl">{project.title}</CardTitle>
          {project.featured && (
            <Badge variant="default">⭐ Projet phare</Badge>
          )}
        </div>
        <CardDescription>{project.description}</CardDescription>
      </CardHeader>

      <CardContent className="flex-1">
        <div className="flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <Badge key={tag} variant="secondary">
              {tag}
            </Badge>
          ))}
        </div>
      </CardContent>

      <CardFooter className="gap-2">
        {project.github && (
          <Button variant="outline" asChild className="flex-1">
            <a href={project.github} target="_blank" rel="noopener noreferrer">
              GitHub
            </a>
          </Button>
        )}
        {project.demo && (
          <Button asChild className="flex-1">
            <a href={project.demo} target="_blank" rel="noopener noreferrer">
              Démo live
            </a>
          </Button>
        )}
      </CardFooter>
    </Card>
  )
}