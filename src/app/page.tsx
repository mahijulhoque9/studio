import { ActionsGrid } from "@/components/actions-grid";
import { Header } from "@/components/header";
import { ProfileHero } from "@/components/profile-hero";
import { TransactionHistory } from "@/components/transaction-history";
import { Button } from "@/components/ui/button";
import { PlusCircle } from "lucide-react";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground">
      <Header />
      <main className="flex-1 w-full max-w-4xl mx-auto p-0 md:p-0 space-y-4">
        <ProfileHero />
        <div className="grid grid-cols-2 gap-4 px-4">
          <Button size="lg" className="h-16 text-lg">Transaction History</Button>
          <Button size="lg" className="h-16 text-lg">
            <PlusCircle className="mr-2" />
            Load Money
          </Button>
        </div>
        <div className="px-4 pb-8 space-y-4">
            <TransactionHistory />
            <ActionsGrid />
        </div>
      </main>
    </div>
  );
}
