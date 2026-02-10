"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between">
        
        {/* Logo / Nom */}
        <Link href="/" className="flex items-center space-x-2">
          <span className="text-xl font-bold">Dylane G.</span>
        </Link>

        {/* Navigation Desktop */}
        <nav className="hidden md:flex items-center space-x-6">
          <Link 
            href="#accueil" 
            className="text-sm font-medium transition-colors hover:text-primary"
          >
            Accueil
          </Link>
          <Link 
            href="#projets" 
            className="text-sm font-medium transition-colors hover:text-primary"
          >
            Projets
          </Link>
          <Link 
            href="#apropos" 
            className="text-sm font-medium transition-colors hover:text-primary"
          >
            À propos
          </Link>
          <Link 
            href="#contact" 
            className="text-sm font-medium transition-colors hover:text-primary"
          >
            Contact
          </Link>
        </nav>

        {/* CTA Button */}
        <div className="hidden md:flex">
          <Button asChild>
            <Link href="#contact">Me contacter</Link>
          </Button>
        </div>

        {/* Mobile Menu (on l'ajoutera plus tard) */}
        <div className="md:hidden">
          <Button variant="ghost" size="sm">
            Menu
          </Button>
        </div>

      </div>
    </header>
  )
}