import { ActionsGrid } from "@/components/actions-grid";
import { BalanceCard } from "@/components/balance-card";
import { BottomNav } from "@/components/bottom-nav";
import { Header } from "@/components/header";
import { ProfileHero } from "@/components/profile-hero";
import { RechargeChart } from "@/components/recharge-chart";
import { TransactionHistory } from "@/components/transaction-history";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground">
      <Header />
      <main className="flex-1 w-full max-w-4xl mx-auto p-4 space-y-6 pb-24">
        <BalanceCard />
        <TransactionHistory />
        <RechargeChart />
        <ActionsGrid />
      </main>
      <BottomNav />
    </div>
  );
}
