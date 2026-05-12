"use server";

import { SaleService } from "@/services/sale.service";
import { SaleItem } from "@/lib/types";
import { revalidatePath } from "next/cache";

export async function createSaleAction(
  cashierId: string, 
  items: Omit<SaleItem, 'id' | 'total_price' | 'sale_id'>[], 
  paymentMethod: 'Cash' | 'Card'
) {
  try {
    if (!items || items.length === 0) {
      throw new Error("Cart is empty");
    }

    const sale = await SaleService.createSale(cashierId, items, paymentMethod);
    
    // Revalidate paths that depend on sales and inventory
    revalidatePath("/dashboard");
    revalidatePath("/sales");
    revalidatePath("/inventory");
    
    return { success: true, data: sale };
  } catch (error: any) {
    return { success: false, error: error.message || "Transaction failed" };
  }
}

export async function getSalesHistoryAction() {
  try {
    return await SaleService.getAll();
  } catch (error) {
    return [];
  }
}
