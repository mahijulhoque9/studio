import {
  Banknote,
  Smartphone,
  User,
  Lightbulb,
  Flame,
  Router,
  Plane,
  BusFront,
  TrainFront,
  Bed,
  Send,
  CreditCard,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const ActionButton = ({ icon: Icon, label }: { icon: React.ElementType; label: string }) => (
  <Button variant="ghost" className="flex flex-col h-24 w-full justify-center items-center gap-2 p-2">
    <div className="h-10 w-10 flex items-center justify-center rounded-full bg-primary/10 text-primary">
        <Icon className="h-6 w-6" />
    </div>
    <span className="text-xs text-center text-foreground">{label}</span>
  </Button>
);

export function ActionsGrid() {
  const moneyTransferActions = [
    { icon: Send, label: "To Contact" },
    { icon: Banknote, label: "To Bank" },
    { icon: User, label: "To Self" },
  ];

  const billActions = [
    { icon: Smartphone, label: "Mobile" },
    { icon: Lightbulb, label: "Electricity" },
    { icon: CreditCard, label: "Google Bill Pay" },
    { icon: Flame, label: "Gas Bill" },
    { icon: Router, label: "Broadband" },
    { icon: Flame, label: "LPG Booking" },
  ];

  const ticketActions = [
    { icon: Plane, label: "Flights" },
    { icon: BusFront, label: "Bus" },
    { icon: TrainFront, label: "Train" },
    { icon: Bed, label: "Hotels" },
  ];

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Send Money</CardTitle>
        </CardHeader>
        <CardContent className="grid grid-cols-3 gap-2 md:gap-4">
          {moneyTransferActions.map((action) => (
            <ActionButton key={action.label} {...action} />
          ))}
        </CardContent>
      </Card>
      
      <Card>
        <CardHeader>
          <CardTitle>Bills & Recharges</CardTitle>
        </CardHeader>
        <CardContent className="grid grid-cols-3 md:grid-cols-6 gap-2 md:gap-4">
          {billActions.map((action) => (
            <ActionButton key={action.label} {...action} />
          ))}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Travel & Tickets</CardTitle>
        </CardHeader>
        <CardContent className="grid grid-cols-4 gap-2 md:gap-4">
          {ticketActions.map((action) => (
            <ActionButton key={action.label} {...action} />
          ))}
        </CardContent>
      </Card>
    </div>
  );
}
