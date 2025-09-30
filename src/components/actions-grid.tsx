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
  Zap,
  Cable,
  Landmark,
  Shield,
  Gift,
  CheckCircle,
  ShoppingBag,
  QrCode,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import Image from "next/image";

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
    { icon: Send, label: "To Bank A/C" },
    { icon: Smartphone, label: "To Mobile" },
    { icon: User, label: "To Self A/C" },
    { icon: QrCode, label: "Scan & Pay" },
  ];

  const billActions = [
    { icon: Smartphone, label: "Mobile" },
    { icon: Zap, label: "FASTag" },
    { icon: Router, label: "DTH" },
    { icon: Lightbulb, label: "Electricity" },
    { icon: Flame, label: "Piped Gas" },
    { icon: Flame, label: "Book Cylinder" },
    { icon: Smartphone, label: "Mobile Postpaid" },
    { icon: CreditCard, label: "Google Pay" },
    { icon: Router, label: "Broadband" },
    { icon: Cable, label: "Cable TV" },
    { icon: Landmark, label: "Loan EMI" },
    { icon: Shield, label: "Insurance/LIC" },
  ];

  const ticketActions = [
    { icon: Plane, label: "Flights" },
    { icon: BusFront, label: "Bus" },
    { icon: TrainFront, label: "Train" },
    { icon: Bed, label: "Hotels" },
  ];
  
  const cashbackActions = [
    { icon: Gift, label: "Redeem points" },
    { icon: CheckCircle, label: "Check Points Bal" },
  ];
  
  const shoppingActions = [
    { icon: ShoppingBag, imageUrl: "https://picsum.photos/seed/shop1/200/200", imageHint: "product" },
    { icon: ShoppingBag, imageUrl: "https://picsum.photos/seed/shop2/200/200", imageHint: "product" },
    { icon: ShoppingBag, imageUrl: "https://picsum.photos/seed/shop3/200/200", imageHint: "product" },
  ];


  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Money Transfer</CardTitle>
        </CardHeader>
        <CardContent className="grid grid-cols-4 gap-2 md:gap-4">
          {moneyTransferActions.map((action) => (
            <ActionButton key={action.label} {...action} />
          ))}
        </CardContent>
      </Card>
      
      <Card>
        <CardHeader>
          <CardTitle>Services</CardTitle>
        </CardHeader>
        <CardContent className="grid grid-cols-4 md:grid-cols-6 gap-2 md:gap-4">
          {billActions.map((action) => (
            <ActionButton key={action.label} {...action} />
          ))}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Book Travel Tickets</CardTitle>
        </CardHeader>
        <CardContent className="grid grid-cols-4 gap-2 md:gap-4">
          {ticketActions.map((action) => (
            <ActionButton key={action.label} {...action} />
          ))}
        </CardContent>
      </Card>
      
      <Card>
        <CardHeader>
          <CardTitle>Cashback Points</CardTitle>
        </CardHeader>
        <CardContent className="grid grid-cols-2 gap-2 md:gap-4">
          {cashbackActions.map((action) => (
            <ActionButton key={action.label} {...action} />
          ))}
        </CardContent>
      </Card>
      
      <Card>
        <CardHeader>
          <CardTitle>Shopping</CardTitle>
        </CardHeader>
        <CardContent className="grid grid-cols-3 gap-2 md:gap-4">
          {shoppingActions.map((action, index) => (
            <div key={index} className="aspect-square bg-muted rounded-lg flex items-center justify-center overflow-hidden relative">
                <Image src={action.imageUrl} alt={`Shopping item ${index+1}`} fill style={{ objectFit: 'cover' }} data-ai-hint={action.imageHint} />
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}
