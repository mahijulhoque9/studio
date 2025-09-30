import { Settings, ShoppingBag, ClipboardList, Users } from "lucide-react";
import { Button } from "./ui/button";
import { QrScannerSheet } from "./qr-scanner-sheet";

export function BottomNav() {
  const navItems = [
    { icon: Settings, label: "Settings" },
    { icon: ShoppingBag, label: "Shopping" },
    { icon: ClipboardList, label: "Order" },
    { icon: Users, label: "Referral Status" },
  ];

  return (
    <div className="fixed bottom-0 left-0 right-0 h-20 bg-card border-t z-40">
      <nav className="grid grid-cols-5 items-center h-full max-w-md mx-auto">
        {navItems.slice(0, 2).map((item) => (
          <Button key={item.label} variant="ghost" className="flex flex-col h-full w-full rounded-none items-center justify-center gap-1 text-muted-foreground hover:text-primary focus:text-primary">
            <item.icon className="h-5 w-5" />
            <span className="text-xs font-medium">{item.label}</span>
          </Button>
        ))}

        <div className="flex justify-center items-center">
            <QrScannerSheet />
        </div>

        {navItems.slice(2).map((item) => (
          <Button key={item.label} variant="ghost" className="flex flex-col h-full w-full rounded-none items-center justify-center gap-1 text-muted-foreground hover:text-primary focus:text-primary">
            <item.icon className="h-5 w-5" />
            <span className="text-xs font-medium">{item.label}</span>
          </Button>
        ))}
      </nav>
    </div>
  );
}
