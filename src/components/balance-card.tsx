import { Wallet, PlusCircle, Award } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Separator } from "./ui/separator";

export function BalanceCard() {
  return (
    <Card className="w-full shadow-lg">
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <CardTitle className="text-sm font-medium text-muted-foreground">
          Wallet Balance
        </CardTitle>
        <Wallet className="h-5 w-5 text-muted-foreground" />
      </CardHeader>
      <CardContent>
        <div className="text-4xl font-bold">₹ 1,250.75</div>
        <p className="text-xs text-muted-foreground mt-1">Available to use</p>
      </CardContent>
      <Separator className="my-4" />
      <CardHeader className="flex flex-row items-center justify-between pb-2 pt-0">
        <CardTitle className="text-sm font-medium text-muted-foreground">
          Referral Balance
        </CardTitle>
        <Award className="h-5 w-5 text-muted-foreground" />
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold">₹ 200.00</div>
        <p className="text-xs text-muted-foreground mt-1">Bonus credits</p>
      </CardContent>
      <CardFooter>
        <Button className="w-full" size="lg">
          <PlusCircle className="mr-2 h-5 w-5" /> Add Money
        </Button>
      </CardFooter>
    </Card>
  );
}
