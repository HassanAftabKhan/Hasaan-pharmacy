"use server";

import { AnalyticsService } from "@/services/analytics.service";

export async function getDashboardMetricsAction() {
  try {
    return await AnalyticsService.getDashboardMetrics();
  } catch (error) {
    console.error("Failed to fetch dashboard metrics", error);
    return null;
  }
}
