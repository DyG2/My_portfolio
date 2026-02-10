import { Header } from "@/components/layout/Header"
import { Footer } from "@/components/layout/Footer"

export default function Home() {
  return (
    <>
      <Header />
      <main className="min-h-screen">
        <div className="container py-20">
          <h1 className="text-4xl font-bold">Portfolio - En construction</h1>
          <p className="mt-4 text-muted-foreground">
            Le Header et le Footer fonctionnent ! 🎉
          </p>
        </div>
      </main>
      <Footer />
    </>
  )
}