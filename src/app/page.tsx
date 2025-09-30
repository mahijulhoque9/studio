import { Header } from "@/components/header";
import { ProfileHero } from "@/components/profile-hero";
import { Button } from "@/components/ui/button";
import { PlusCircle } from "lucide-react";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground">
      <Header />
      <main className="flex-1 w-full max-w-4xl mx-auto">
        <ProfileHero />
        <div className="p-4 grid grid-cols-1 md:grid-cols-2 gap-4">
            <Button size="lg" className="h-24 text-xl">Transaction History</Button>
            <Button size="lg" className="h-24 text-xl" variant="outline">
                <PlusCircle className="mr-2 h-6 w-6" /> Load Money
            </Button>
        </div>
      </main>
    </div>
  );
}
