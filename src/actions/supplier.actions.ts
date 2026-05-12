"use server";

import { SupplierService } from "@/services/supplier.service";
import { Supplier } from "@/lib/types";

export async function getSuppliersAction() {
  try {
    return await SupplierService.getAll();
  } catch (error) {
    return [];
  }
}

export async function addSupplierAction(data: Omit<Supplier, 'id' | 'created_at'>) {
  try {
    const newSupplier = await SupplierService.create(data);
    return { success: true, data: newSupplier };
  } catch (error) {
    return { success: false, error: "Failed to add supplier" };
  }
}
