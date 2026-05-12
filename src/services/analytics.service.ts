import { supabase } from '../lib/supabase';
import { DashboardAnalytics } from '../lib/types';

export class AnalyticsService {
  static async getDashboardMetrics(): Promise<DashboardAnalytics> {
    const today = new Date().toISOString().split('T')[0];

    // Total Sales Today
    const { data: salesData, error: salesError } = await supabase
      .from('sales')
      .select('*, sale_items(*)')
      .gte('created_at', today);

    const todaySales = salesData || [];
    const totalSalesToday = todaySales.reduce((sum, sale) => sum + Number(sale.total_amount), 0);

    // Calculate Net Profit
    let netProfitToday = 0;
    // For net profit, we'd ideally join with medicines to get purchase_price at time of sale.
    // For MVP, assuming purchase_price is somewhat stable, we can fetch all sold item details:
    for (const sale of todaySales) {
      if (sale.sale_items) {
        for (const item of sale.sale_items) {
          const { data: med } = await supabase.from('medicines').select('purchase_price').eq('id', item.medicine_id).single();
          if (med) {
            const costPrice = Number(med.purchase_price) * item.quantity;
            const sellingPrice = Number(item.total_price);
            netProfitToday += (sellingPrice - costPrice);
          }
        }
      }
    }

    // Inventory Metrics
    const { data: medicines } = await supabase.from('medicines').select('stock, selling_price, min_stock_level, expiry_date');
    
    let totalInventoryValue = 0;
    let lowStockCount = 0;
    let expiringCount = 0;

    const thirtyDaysFromNow = new Date();
    thirtyDaysFromNow.setDate(thirtyDaysFromNow.getDate() + 30);

    if (medicines) {
      for (const med of medicines) {
        totalInventoryValue += (med.stock * Number(med.selling_price));
        if (med.stock <= med.min_stock_level) lowStockCount++;
        if (new Date(med.expiry_date) <= thirtyDaysFromNow) expiringCount++;
      }
    }

    const salesTrend = [
      { name: "Mon", total: 1200 },
      { name: "Tue", total: 2100 },
      { name: "Wed", total: totalSalesToday || 1800 } // Dummy historical trend for MVP
    ];

    // Fetch recent 5 sales
    const { data: recentSales } = await supabase
      .from('sales')
      .select('*, sale_items(*)')
      .order('created_at', { ascending: false })
      .limit(5);

    return {
      totalSalesToday,
      netProfitToday,
      totalInventoryValue,
      lowStockCount,
      expiringCount,
      recentSales: recentSales || [],
      salesTrend
    };
  }
}
