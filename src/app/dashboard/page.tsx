"use client";

import { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/Table";
import { ArrowUpRight, ArrowDownRight, Package, DollarSign, Activity, AlertTriangle, Loader2 } from "lucide-react";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { getDashboardMetricsAction } from "@/actions/analytics.actions";
import { DashboardAnalytics } from "@/lib/types";

const salesData = [
  { name: "Mon", total: 1200 },
  { name: "Tue", total: 2100 },
  { name: "Wed", total: 1800 },
  { name: "Thu", total: 2400 },
  { name: "Fri", total: 2800 },
  { name: "Sat", total: 3200 },
  { name: "Sun", total: 1500 },
];

const recentSales = [
  { id: "INV-001", time: "10:24 AM", items: "Panadol, Augmentin", total: "$45.00" },
  { id: "INV-002", time: "11:05 AM", items: "Vitamin C, Zinc", total: "$22.50" },
  { id: "INV-003", time: "11:42 AM", items: "Insulin Syringes", total: "$12.00" },
  { id: "INV-004", time: "12:15 PM", items: "Cough Syrup, Inhaler", total: "$38.00" },
];

const lowStockItems = [
  { name: "Amoxicillin 500mg", stock: 12, min: 20 },
  { name: "Ibuprofen 400mg", stock: 5, min: 50 },
  { name: "N95 Masks", stock: 2, min: 100 },
];

export default function Dashboard() {
  const [metrics, setMetrics] = useState<DashboardAnalytics | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadData() {
      const data = await getDashboardMetricsAction();
      if (data) setMetrics(data);
      setLoading(false);
    }
    loadData();
  }, []);

  if (loading) {
    return (
      <div className="p-8 flex justify-center items-center h-full">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  if (!metrics) return null;
  return (
    <div className="p-8 space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
        <p className="text-muted-foreground mt-1">Overview of your pharmacy today.</p>
      </div>

      {/* Metrics Row */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Total Sales</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">${metrics.totalSalesToday.toFixed(2)}</div>
            <p className="text-xs text-muted-foreground flex items-center mt-1">
              <span className="text-secondary flex items-center mr-1">
                <ArrowUpRight className="h-3 w-3 mr-1" /> Today
              </span>
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Net Profit</CardTitle>
            <Activity className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">${metrics.netProfitToday.toFixed(2)}</div>
            <p className="text-xs text-muted-foreground flex items-center mt-1">
              <span className="text-secondary flex items-center mr-1">
                <ArrowUpRight className="h-3 w-3 mr-1" /> Today
              </span>
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Low Stock Alerts</CardTitle>
            <AlertTriangle className="h-4 w-4 text-warning" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-warning">{metrics.lowStockCount} Items</div>
            <p className="text-xs text-muted-foreground mt-1">Require immediate ordering</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Total Inventory</CardTitle>
            <Package className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">${metrics.totalInventoryValue.toFixed(2)}</div>
            <p className="text-xs text-muted-foreground mt-1">Total inventory value</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 md:grid-cols-7 lg:grid-cols-7">
        {/* Chart Section */}
        <Card className="col-span-4">
          <CardHeader>
            <CardTitle>Revenue Overview</CardTitle>
          </CardHeader>
          <CardContent className="pl-0">
            <div className="h-[300px] w-full mt-4">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={metrics.salesTrend} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                  <defs>
                    <linearGradient id="colorTotal" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="var(--primary)" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="var(--primary)" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <XAxis dataKey="name" stroke="#888888" fontSize={12} tickLine={false} axisLine={false} />
                  <YAxis stroke="#888888" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(value) => `$${value}`} />
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--border)" />
                  <Tooltip 
                    contentStyle={{ backgroundColor: "var(--card)", borderColor: "var(--border)", borderRadius: "8px" }}
                    itemStyle={{ color: "var(--foreground)" }}
                  />
                  <Area type="monotone" dataKey="total" stroke="var(--primary)" strokeWidth={3} fillOpacity={1} fill="url(#colorTotal)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* Low Stock Widget */}
        <Card className="col-span-3">
          <CardHeader>
            <CardTitle>Critical Low Stock</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {metrics.lowStockCount > 0 ? (
                <div className="flex items-center justify-between p-3 border border-border rounded-lg bg-background">
                  <div>
                    <p className="font-medium text-warning">Check Inventory Page</p>
                    <p className="text-sm text-muted-foreground">You have {metrics.lowStockCount} items running low.</p>
                  </div>
                  <div className="text-right">
                    <button className="text-xs text-primary font-medium hover:underline mt-1">View List</button>
                  </div>
                </div>
              ) : (
                <p className="text-sm text-muted-foreground">All stock levels are optimal.</p>
              )}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Recent Sales Table */}
      <Card>
        <CardHeader>
          <CardTitle>Recent Transactions</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-[100px]">Invoice</TableHead>
                <TableHead>Time</TableHead>
                <TableHead>Items</TableHead>
                <TableHead className="text-right">Total</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {metrics.recentSales.length > 0 ? metrics.recentSales.map((sale) => (
                <TableRow key={sale.id}>
                  <TableCell className="font-medium text-primary">{sale.invoice_number}</TableCell>
                  <TableCell>{new Date(sale.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</TableCell>
                  <TableCell>{sale.items ? sale.items.map(i => i.medicine_name).join(", ") : 'Items'}</TableCell>
                  <TableCell className="text-right font-bold">${Number(sale.total_amount).toFixed(2)}</TableCell>
                </TableRow>
              )) : (
                <TableRow>
                  <TableCell colSpan={4} className="text-center text-muted-foreground h-24">No recent sales.</TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
