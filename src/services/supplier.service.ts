import { supabase } from '../lib/supabase';
import { Supplier } from '../lib/types';

export class SupplierService {
  static async getAll(): Promise<Supplier[]> {
    const { data, error } = await supabase.from('suppliers').select('*').order('name');
    if (error) return [];
    return data as Supplier[];
  }

  static async create(data: Omit<Supplier, 'id' | 'created_at'>): Promise<Supplier | null> {
    const { data: newSupplier, error } = await supabase
      .from('suppliers')
      .insert([data])
      .select()
      .single();
    if (error) throw error;
    return newSupplier as Supplier;
  }
}
