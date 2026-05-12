"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";

export default function ReportsPage() {
  return (
    <div className="p-8 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Reports</h1>
          <p className="text-muted-foreground mt-1">Detailed financial and sales analytics.</p>
        </div>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Coming Soon</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">The UI for this module will be implemented in the next phase of development.</p>
        </CardContent>
      </Card>
    </div>
  );
}
