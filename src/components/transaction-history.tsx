import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableRow,
} from "@/components/ui/table";

const transactions = [
  {
    name: "Netflix Subscription",
    type: "debit",
    date: "July 15, 2024",
    amount: "- ₹999.00",
    status: "Completed",
    avatar: "https://picsum.photos/seed/netflix/40/40",
    avatarHint: "logo brand",
  },
  {
    name: "John Doe",
    type: "credit",
    date: "July 14, 2024",
    amount: "+ ₹5,000.00",
    status: "Completed",
    avatar: "https://picsum.photos/seed/johndoe/40/40",
    avatarHint: "man portrait",
  },
  {
    name: "Electricity Bill",
    type: "debit",
    date: "July 12, 2024",
    amount: "- ₹2,540.50",
    status: "Completed",
    avatar: "https://picsum.photos/seed/power/40/40",
    avatarHint: "bulb icon",
  },
  {
    name: "Jane Smith",
    type: "debit",
    date: "July 11, 2024",
    amount: "- ₹1,200.00",
    status: "Pending",
    avatar: "https://picsum.photos/seed/janesmith/40/40",
    avatarHint: "woman portrait",
  },
  {
    name: "Cashback Received",
    type: "credit",
    date: "July 10, 2024",
    amount: "+ ₹50.00",
    status: "Completed",
    avatar: "https://picsum.photos/seed/cashback/40/40",
    avatarHint: "money icon",
  },
];

export function TransactionHistory() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Recent Transactions</CardTitle>
      </CardHeader>
      <CardContent className="p-0">
        <Table>
          <TableBody>
            {transactions.map((transaction, index) => (
              <TableRow key={index}>
                <TableCell>
                  <div className="flex items-center gap-4">
                    <Avatar className="h-10 w-10">
                      <AvatarImage data-ai-hint={transaction.avatarHint} src={transaction.avatar} alt={transaction.name} />
                      <AvatarFallback>{transaction.name.substring(0, 2).toUpperCase()}</AvatarFallback>
                    </Avatar>
                    <div className="grid gap-1">
                      <p className="font-medium">{transaction.name}</p>
                      <p className="text-sm text-muted-foreground">{transaction.date}</p>
                    </div>
                  </div>
                </TableCell>
                <TableCell className="text-right">
                  <div className={`font-semibold ${transaction.type === 'credit' ? 'text-emerald-600' : ''}`}>
                    {transaction.amount}
                  </div>
                  <Badge 
                    className="text-xs mt-1" 
                    variant={transaction.status === 'Completed' ? 'secondary' : 'outline'}
                  >
                    {transaction.status}
                  </Badge>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
