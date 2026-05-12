import { supabase } from '../lib/supabase';
import { Medicine } from '../lib/types';

export class MedicineService {
  static async getAll(): Promise<Medicine[]> {
    const { data, error } = await supabase
      .from('medicines')
      .select(`
        *,
        categories(name)
      `)
      .order('name');
      
    if (error) {
      console.error("Supabase Error [getAllMedicines]:", error);
      return [];
    }
    
    return data.map(m => ({
      ...m,
      category_name: m.categories ? m.categories.name : 'Uncategorized'
    })) as Medicine[];
  }

  static async getById(id: string): Promise<Medicine | null> {
    const { data, error } = await supabase
      .from('medicines')
      .select('*')
      .eq('id', id)
      .single();
      
    if (error) return null;
    return data as Medicine;
  }

  static async create(data: Omit<Medicine, 'id' | 'created_at' | 'category_name'>): Promise<Medicine | null> {
    const { data: newMed, error } = await supabase
      .from('medicines')
      .insert([data])
      .select()
      .single();
      
    if (error) {
      console.error("Supabase Error [createMedicine]:", error);
      throw error;
    }
    return newMed as Medicine;
  }

  static async update(id: string, data: Partial<Medicine>): Promise<Medicine | null> {
    const { data: updated, error } = await supabase
      .from('medicines')
      .update(data)
      .eq('id', id)
      .select()
      .single();
      
    if (error) throw error;
    return updated as Medicine;
  }

  static async delete(id: string): Promise<boolean> {
    const { error } = await supabase
      .from('medicines')
      .delete()
      .eq('id', id);
      
    return !error;
  }

  static async search(query: string): Promise<Medicine[]> {
    const { data, error } = await supabase
      .from('medicines')
      .select('*')
      .or(`name.ilike.%${query}%,generic_name.ilike.%${query}%,barcode.eq.${query}`);
      
    if (error) return [];
    return data as Medicine[];
  }

  static async updateStock(id: string, quantityChange: number): Promise<boolean> {
    // Note: In production, use Supabase RPC for atomic decrement to prevent race conditions
    // For MVP, doing read-then-write
    const med = await this.getById(id);
    if (!med) return false;
    
    const newStock = Math.max(0, med.stock + quantityChange);
    const { error } = await supabase
      .from('medicines')
      .update({ stock: newStock })
      .eq('id', id);
      
    return !error;
  }
}
