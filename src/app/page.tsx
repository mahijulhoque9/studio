import { ProfileHero } from "@/components/profile-hero";
import { Button } from "@/components/ui/button";
import { PlusCircle } from "lucide-react";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-muted/20 text-foreground">
      <main className="flex-1 w-full max-w-4xl mx-auto">
        <ProfileHero />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 p-4">
          <Button className="h-24 text-xl font-bold" size="lg">Transaction History</Button>
          <Button className="h-24 text-xl font-bold" size="lg">
            <PlusCircle className="mr-2 h-6 w-6" /> Load Money
          </Button>
        </div>
      </main>
    </div>
  );
}
