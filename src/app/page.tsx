import { ActionsGrid } from "@/components/actions-grid";
import { Header } from "@/components/header";
import { ProfileHero } from "@/components/profile-hero";
import { TransactionHistory } from "@/components/transaction-history";
import { Button } from "@/components/ui/button";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground">
      <Header />
      <main className="flex-1 w-full max-w-4xl mx-auto p-0 md:p-0 space-y-4">
        <ProfileHero />
        <div className="px-4 pb-8 space-y-4">
            <TransactionHistory />
            <ActionsGrid />
        </div>
      </main>
    </div>
  );
}
