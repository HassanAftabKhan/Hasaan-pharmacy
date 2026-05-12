"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";

export default function NotificationsPage() {
  return (
    <div className="p-8 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Notifications</h1>
          <p className="text-muted-foreground mt-1">System alerts, inventory warnings, and messages.</p>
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
