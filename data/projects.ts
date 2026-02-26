export interface Project {
  id: string
  title: string
  description: string
  longDescription: string
  image: string
  tags: string[]
  github?: string
  demo?: string
  featured: boolean
}

export const projects: Project[] = [
  {
    id: "ombilahy",
    title: "Ombilahy",
    description: "Projet phare - Description courte de Ombilahy",
    longDescription: "Description détaillée du projet Ombilahy. Explique ce que c'est, les technologies utilisées, les défis rencontrés, et ce que tu as appris.",
    image: "/projects/ombilahy.jpg", // On mettra une vraie image plus tard
    tags: ["React", "Next.js", "TypeScript", "Tailwind"],
    github: "https://github.com/ton-username/ombilahy",
    demo: "https://ombilahy.vercel.app",
    featured: true
  },
  {
    id: "projet-2",
    title: "Projet 2",
    description: "Description courte de ton deuxième projet",
    longDescription: "Description détaillée du projet 2",
    image: "/projects/projet-2.jpg",
    tags: ["Node.js", "Express", "MongoDB"],
    github: "https://github.com/ton-username/projet-2",
    featured: false
  },
  {
    id: "projet-3",
    title: "Projet 3",
    description: "Description courte de ton troisième projet",
    longDescription: "Description détaillée du projet 3",
    image: "/projects/projet-3.jpg",
    tags: ["Python", "Django", "PostgreSQL"],
    github: "https://github.com/ton-username/projet-3",
    featured: false
  }
]