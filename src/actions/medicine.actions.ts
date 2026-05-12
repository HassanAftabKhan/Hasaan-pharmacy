"use server";

import { MedicineService } from "@/services/medicine.service";
import { Medicine } from "@/lib/types";
import { revalidatePath } from "next/cache";

export async function getMedicinesAction() {
  try {
    return await MedicineService.getAll();
  } catch (error) {
    console.error("Failed to fetch medicines", error);
    return [];
  }
}

export async function addMedicineAction(data: Omit<Medicine, 'id'>) {
  try {
    const newMed = await MedicineService.create(data);
    revalidatePath("/medicines");
    revalidatePath("/inventory");
    return { success: true, data: newMed };
  } catch (error) {
    return { success: false, error: "Failed to add medicine" };
  }
}

export async function searchMedicinesAction(query: string) {
  try {
    return await MedicineService.search(query);
  } catch (error) {
    return [];
  }
}
