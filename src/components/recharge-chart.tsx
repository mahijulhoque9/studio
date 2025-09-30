"use client"

import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from "recharts"

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart"

const chartData = [
  { month: "January", commission: 186 },
  { month: "February", commission: 305 },
  { month: "March", commission: 237 },
  { month: "April", commission: 173 },
  { month: "May", commission: 209 },
  { month: "June", commission: 214 },
]

const chartConfig = {
  commission: {
    label: "Commission (₹)",
    color: "hsl(var(--primary))",
  },
}

export function RechargeChart() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Recharge Commission Chart</CardTitle>
        <CardDescription>January - June 2024</CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig} className="min-h-[200px] w-full">
          <BarChart accessibilityLayer data={chartData}>
            <CartesianGrid vertical={false} />
            <XAxis
              dataKey="month"
              tickLine={false}
              tickMargin={10}
              axisLine={false}
              tickFormatter={(value) => value.slice(0, 3)}
            />
            <YAxis tickFormatter={(value) => `₹${value}`} />
            <ChartTooltip cursor={false} content={<ChartTooltipContent />} />
            <Bar dataKey="commission" fill="var(--color-commission)" radius={4} />
          </BarChart>
        </ChartContainer>
      </CardContent>
    </Card>
  )
}
