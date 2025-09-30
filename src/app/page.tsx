import { Button } from "@/components/ui/button";
import { Header } from "@/components/header";
import { ProfileHero } from "@/components/profile-hero";
import { Plus } from "lucide-react";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground">
      <Header />
      <main className="flex-1 w-full max-w-4xl mx-auto p-0 md:p-0">
        <ProfileHero />
        <div className="p-4 grid grid-cols-1 md:grid-cols-2 gap-4">
          <Button size="lg" className="h-16 text-lg">Transaction History</Button>
          <Button size="lg" className="h-16 text-lg" variant="outline">
            <Plus className="mr-2" /> Load Money
          </Button>
        </div>
      </main>
    </div>
  );
}
