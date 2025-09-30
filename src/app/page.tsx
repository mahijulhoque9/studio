import { ActionsGrid } from "@/components/actions-grid";
import { BottomNav } from "@/components/bottom-nav";
import { Header } from "@/components/header";
import { ProfileHero } from "@/components/profile-hero";
import { Button } from "@/components/ui/button";
import { CreditCard, History } from "lucide-react";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-muted/20 text-foreground">
      <Header />
      <main className="flex-1 w-full max-w-4xl mx-auto p-4 space-y-6 pb-24">
        <ProfileHero />
        <div className="grid grid-cols-2 gap-4">
          <Button size="lg" className="h-16 text-lg">
            <History className="mr-2 h-6 w-6" /> Transaction History
          </Button>
          <Button size="lg" className="h-16 text-lg">
            <CreditCard className="mr-2 h-6 w-6" /> Load Money
          </Button>
        </div>
        <ActionsGrid />
      </main>
      <BottomNav />
    </div>
  );
}
