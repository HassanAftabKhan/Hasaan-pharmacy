"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { ArrowLeft, Save, Loader2 } from "lucide-react";
import Link from "next/link";
import { addMedicineAction } from "@/actions/medicine.actions";

export default function AddMedicinePage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    generic_name: "",
    manufacturer: "",
    purchase_price: "",
    selling_price: "",
    min_stock_level: "10",
    stock: "0",
    barcode: "",
    rack_location: "",
    expiry_date: ""
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const dataToSubmit = {
        name: formData.name,
        generic_name: formData.generic_name,
        manufacturer: formData.manufacturer,
        purchase_price: Number(formData.purchase_price),
        selling_price: Number(formData.selling_price),
        min_stock_level: Number(formData.min_stock_level),
        stock: Number(formData.stock),
        barcode: formData.barcode,
        rack_location: formData.rack_location,
        expiry_date: formData.expiry_date
      };

      const res = await addMedicineAction(dataToSubmit);
      if (res.success) {
        router.push("/medicines");
      } else {
        alert("Error adding medicine");
      }
    } catch (err) {
      console.error(err);
      alert("Failed to submit.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="p-8 space-y-6 max-w-5xl mx-auto">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <Link href="/medicines" className="p-2 border border-border rounded-lg hover:bg-muted transition-colors">
            <ArrowLeft className="h-5 w-5" />
          </Link>
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Add New Medicine</h1>
            <p className="text-muted-foreground mt-1">Enter the details to register a new drug in the system.</p>
          </div>
        </div>
        <button 
          type="submit" 
          disabled={loading}
          className="bg-primary text-primary-foreground px-6 py-2.5 rounded-lg font-bold shadow-lg hover:bg-primary/90 flex items-center transition-all disabled:opacity-70"
        >
          {loading ? <Loader2 className="h-5 w-5 mr-2 animate-spin" /> : <Save className="h-5 w-5 mr-2" />}
          {loading ? 'Saving...' : 'Save Medicine'}
        </button>
      </div>

      <div className="grid grid-cols-3 gap-6">
        <div className="col-span-2 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Basic Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium">Brand Name</label>
                  <input required name="name" value={formData.name} onChange={handleChange} type="text" className="w-full border border-border rounded-lg px-3 py-2 bg-background focus:outline-none focus:ring-2 focus:ring-primary/20" placeholder="e.g. Panadol" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Generic/Formula Name</label>
                  <input required name="generic_name" value={formData.generic_name} onChange={handleChange} type="text" className="w-full border border-border rounded-lg px-3 py-2 bg-background focus:outline-none focus:ring-2 focus:ring-primary/20" placeholder="e.g. Paracetamol" />
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium">Expiry Date</label>
                  <input required name="expiry_date" value={formData.expiry_date} onChange={handleChange} type="date" className="w-full border border-border rounded-lg px-3 py-2 bg-background focus:outline-none focus:ring-2 focus:ring-primary/20" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Manufacturer</label>
                  <input name="manufacturer" value={formData.manufacturer} onChange={handleChange} type="text" className="w-full border border-border rounded-lg px-3 py-2 bg-background focus:outline-none focus:ring-2 focus:ring-primary/20" placeholder="e.g. GSK" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Pricing & Initial Stock</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-3 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium">Purchase Price</label>
                  <div className="relative">
                    <span className="absolute left-3 top-2.5 text-muted-foreground">$</span>
                    <input required name="purchase_price" value={formData.purchase_price} onChange={handleChange} type="number" step="0.01" className="w-full border border-border rounded-lg pl-8 pr-3 py-2 bg-background focus:outline-none focus:ring-2 focus:ring-primary/20" placeholder="0.00" />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Selling Price</label>
                  <div className="relative">
                    <span className="absolute left-3 top-2.5 text-muted-foreground">$</span>
                    <input required name="selling_price" value={formData.selling_price} onChange={handleChange} type="number" step="0.01" className="w-full border border-border rounded-lg pl-8 pr-3 py-2 bg-background focus:outline-none focus:ring-2 focus:ring-primary/20" placeholder="0.00" />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Initial Stock Quantity</label>
                  <input required name="stock" value={formData.stock} onChange={handleChange} type="number" className="w-full border border-border rounded-lg px-3 py-2 bg-background focus:outline-none focus:ring-2 focus:ring-primary/20" placeholder="0" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="col-span-1 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Inventory Details</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <label className="text-sm font-medium">Barcode (UPC/EAN)</label>
                <input name="barcode" value={formData.barcode} onChange={handleChange} type="text" className="w-full border border-border rounded-lg px-3 py-2 bg-background focus:outline-none focus:ring-2 focus:ring-primary/20" placeholder="Scan or type barcode" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Rack/Shelf Location</label>
                <input name="rack_location" value={formData.rack_location} onChange={handleChange} type="text" className="w-full border border-border rounded-lg px-3 py-2 bg-background focus:outline-none focus:ring-2 focus:ring-primary/20" placeholder="e.g. A1-Shelf 3" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Min Stock Alert Level</label>
                <input required name="min_stock_level" value={formData.min_stock_level} onChange={handleChange} type="number" className="w-full border border-border rounded-lg px-3 py-2 bg-background focus:outline-none focus:ring-2 focus:ring-primary/20" placeholder="e.g. 20" />
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </form>
  );
}
