import { supabase } from '../lib/supabase';
import { Sale, SaleItem } from '../lib/types';
import { MedicineService } from './medicine.service';

export class SaleService {
  static async getAll(): Promise<Sale[]> {
    const { data, error } = await supabase
      .from('sales')
      .select(`
        *,
        sale_items(*)
      `)
      .order('created_at', { ascending: false });

    if (error) return [];
    
    return data.map(sale => ({
      ...sale,
      items: sale.sale_items
    })) as Sale[];
  }

  static async createSale(
    cashierId: string, 
    items: Omit<SaleItem, 'id' | 'total_price' | 'sale_id'>[], 
    paymentMethod: 'Cash' | 'Card',
    discount: number = 0
  ): Promise<Sale | null> {
    
    let subtotal = 0;
    const processedItems: Omit<SaleItem, 'id' | 'sale_id'>[] = [];

    // Calculate totals
    for (let item of items) {
      const totalPrice = item.quantity * item.unit_price;
      subtotal += totalPrice;
      processedItems.push({
        ...item,
        total_price: totalPrice
      });
    }

    const tax = subtotal * 0.05; // 5% tax
    const totalAmount = subtotal - discount + tax;
    
    // Generate Invoice Number
    const invoiceNumber = `INV-${Date.now()}`;

    // 1. Create Sale Record
    const { data: saleData, error: saleError } = await supabase
      .from('sales')
      .insert([{
        invoice_number: invoiceNumber,
        cashier_id: cashierId || null, // If testing without auth, allow null if schema permits
        subtotal,
        discount,
        tax,
        total_amount: totalAmount,
        payment_method: paymentMethod
      }])
      .select()
      .single();

    if (saleError || !saleData) {
      console.error("Sale Error:", saleError);
      throw new Error("Failed to create sale");
    }

    // 2. Create Sale Items & Deduct Stock
    const saleItemsToInsert = processedItems.map(item => ({
      sale_id: saleData.id,
      medicine_id: item.medicine_id,
      medicine_name: item.medicine_name,
      quantity: item.quantity,
      unit_price: item.unit_price,
      total_price: item.total_price
    }));

    const { error: itemsError } = await supabase
      .from('sale_items')
      .insert(saleItemsToInsert);

    if (itemsError) {
      console.error("Sale Items Error:", itemsError);
    }

    // 3. Update Inventory
    for (let item of items) {
      await MedicineService.updateStock(item.medicine_id, -item.quantity);
      
      // Log inventory change
      await supabase.from('inventory_logs').insert([{
        medicine_id: item.medicine_id,
        user_id: cashierId || null,
        quantity_change: -item.quantity,
        reason: 'Sale'
      }]);
    }

    return saleData as Sale;
  }
}
