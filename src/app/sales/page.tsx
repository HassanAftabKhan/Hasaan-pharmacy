"use client";

import { useEffect, useState } from "react";
import { Card, CardContent } from "@/components/ui/Card";
import { Search, User, Plus, Trash2, Receipt, CreditCard, Loader2 } from "lucide-react";
import { getMedicinesAction } from "@/actions/medicine.actions";
import { createSaleAction } from "@/actions/sale.actions";
import { Medicine } from "@/lib/types";

export default function POSPage() {
  const [medicines, setMedicines] = useState<Medicine[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [cart, setCart] = useState<{ med: Medicine; qty: number }[]>([]);
  const [checkingOut, setCheckingOut] = useState(false);

  useEffect(() => {
    async function loadData() {
      const data = await getMedicinesAction();
      setMedicines(data);
      setLoading(false);
    }
    loadData();
  }, []);

  const addToCart = (med: Medicine) => {
    if (med.stock <= 0) {
      alert("Out of stock!");
      return;
    }
    setCart((prev) => {
      const existing = prev.find((item) => item.med.id === med.id);
      if (existing) {
        if (existing.qty >= med.stock) {
          alert("Cannot exceed available stock");
          return prev;
        }
        return prev.map((item) =>
          item.med.id === med.id ? { ...item, qty: item.qty + 1 } : item
        );
      }
      return [...prev, { med, qty: 1 }];
    });
  };

  const updateQty = (id: string, delta: number) => {
    setCart((prev) =>
      prev.map((item) => {
        if (item.med.id === id) {
          const newQty = item.qty + delta;
          if (newQty > item.med.stock) {
            alert("Cannot exceed available stock");
            return item;
          }
          return { ...item, qty: Math.max(1, newQty) };
        }
        return item;
      })
    );
  };

  const removeFromCart = (id: string) => {
    setCart((prev) => prev.filter((item) => item.med.id !== id));
  };

  const handleCheckout = async (paymentMethod: 'Cash' | 'Card') => {
    if (cart.length === 0) return;
    setCheckingOut(true);

    const items = cart.map(item => ({
      medicine_id: item.med.id,
      medicine_name: item.med.name,
      quantity: item.qty,
      unit_price: item.med.selling_price
    }));

    // In a real app, you'd get the actual logged-in user ID
    // For MVP, we pass an empty string so the service maps it to null (to prevent Postgres UUID syntax errors)
    const cashierId = "";

    const res = await createSaleAction(cashierId, items, paymentMethod);
    if (res.success) {
      alert(`Sale completed successfully! Invoice: ${res.data?.invoice_number}`);
      setCart([]);
      // Refresh inventory
      const data = await getMedicinesAction();
      setMedicines(data);
    } else {
      alert("Failed to complete sale: " + res.error);
    }
    setCheckingOut(false);
  };

  const filteredMedicines = medicines.filter(
    (m) =>
      m.name.toLowerCase().includes(search.toLowerCase()) ||
      m.barcode.includes(search)
  );

  const subtotal = cart.reduce((sum, item) => sum + item.med.selling_price * item.qty, 0);
  const tax = subtotal * 0.05;
  const total = subtotal + tax;

  return (
    <div className="h-[calc(100vh-4rem)] flex flex-col md:flex-row bg-background">
      {/* Left Area - Search & Products */}
      <div className="flex-1 flex flex-col p-6 border-r border-border">
        <div>
          <h1 className="text-2xl font-bold mb-4">Point of Sale</h1>
          <div className="flex space-x-4 mb-6">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-3 h-5 w-5 text-muted-foreground" />
              <input
                type="text"
                className="w-full border border-border bg-card rounded-xl pl-10 pr-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary/50 text-lg shadow-sm"
                placeholder="Search by Name or Barcode..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                autoFocus
              />
            </div>
          </div>
        </div>

        {/* Products Grid */}
        <div className="flex-1 overflow-y-auto">
          {loading ? (
            <div className="flex items-center justify-center h-full">
              <Loader2 className="h-8 w-8 animate-spin text-primary" />
            </div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {filteredMedicines.map((item) => (
                <Card
                  key={item.id}
                  onClick={() => addToCart(item)}
                  className={`cursor-pointer transition-colors hover:shadow-md group ${
                    item.stock <= 0 ? "opacity-50" : "hover:border-primary"
                  }`}
                >
                  <CardContent className="p-4 flex flex-col h-full justify-between">
                    <div>
                      <h4 className="font-bold text-sm leading-tight group-hover:text-primary">
                        {item.name}
                      </h4>
                      <p className="text-xs text-muted-foreground mt-1">
                        Stock: {item.stock} {item.stock <= 0 && "(Out of stock)"}
                      </p>
                    </div>
                    <div className="mt-3 flex items-center justify-between">
                      <span className="font-bold">${Number(item.selling_price).toFixed(2)}</span>
                      <div className="bg-primary/10 p-1.5 rounded-md text-primary opacity-0 group-hover:opacity-100 transition-opacity">
                        <Plus className="h-4 w-4" />
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Right Area - Cart & Checkout */}
      <div className="w-full md:w-[400px] lg:w-[450px] bg-card flex flex-col shadow-xl z-10 border-l border-border">
        {/* Customer Info */}
        <div className="p-4 border-b border-border flex items-center justify-between bg-muted/30">
          <div className="flex items-center text-muted-foreground">
            <User className="h-5 w-5 mr-2" />
            <span className="font-medium text-sm">Walk-in Customer</span>
          </div>
        </div>

        {/* Cart Items */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {cart.length === 0 ? (
            <div className="text-center text-muted-foreground mt-10">Cart is empty</div>
          ) : (
            cart.map((item) => (
              <div key={item.med.id} className="flex justify-between p-3 border border-border rounded-lg bg-background">
                <div className="flex-1">
                  <h4 className="font-bold text-sm">{item.med.name}</h4>
                  <div className="flex items-center mt-2 space-x-3">
                    <div className="flex items-center border border-border rounded-md bg-muted">
                      <button onClick={() => updateQty(item.med.id, -1)} className="px-2 py-0.5 text-lg hover:text-primary">-</button>
                      <span className="px-3 text-sm font-medium border-x border-border">{item.qty}</span>
                      <button onClick={() => updateQty(item.med.id, 1)} className="px-2 py-0.5 text-lg hover:text-primary">+</button>
                    </div>
                    <span className="text-sm text-muted-foreground">${Number(item.med.selling_price).toFixed(2)}</span>
                  </div>
                </div>
                <div className="flex flex-col items-end justify-between ml-4">
                  <span className="font-bold">${(item.qty * item.med.selling_price).toFixed(2)}</span>
                  <button onClick={() => removeFromCart(item.med.id)} className="text-destructive hover:bg-destructive/10 p-1 rounded transition-colors">
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Totals & Payment */}
        <div className="p-6 border-t border-border bg-background">
          <div className="space-y-3 mb-6">
            <div className="flex justify-between text-sm text-muted-foreground">
              <span>Subtotal</span>
              <span>${subtotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-sm text-muted-foreground">
              <span>Tax (5%)</span>
              <span>${tax.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-2xl font-bold pt-2 border-t border-border mt-2">
              <span>Total</span>
              <span className="text-primary">${total.toFixed(2)}</span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <button
              onClick={() => handleCheckout("Card")}
              disabled={cart.length === 0 || checkingOut}
              className="flex items-center justify-center py-4 rounded-xl border border-border font-bold hover:bg-muted transition-colors text-foreground disabled:opacity-50"
            >
              {checkingOut ? <Loader2 className="h-5 w-5 animate-spin" /> : <><CreditCard className="h-5 w-5 mr-2" /> Card</>}
            </button>
            <button
              onClick={() => handleCheckout("Cash")}
              disabled={cart.length === 0 || checkingOut}
              className="flex items-center justify-center py-4 rounded-xl bg-primary text-primary-foreground font-bold hover:bg-primary/90 transition-colors shadow-lg shadow-primary/20 disabled:opacity-50"
            >
              {checkingOut ? <Loader2 className="h-5 w-5 animate-spin" /> : <><Receipt className="h-5 w-5 mr-2" /> Cash</>}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
