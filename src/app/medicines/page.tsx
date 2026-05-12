"use client";

import { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/Table";
import { Plus, Search, Filter, MoreHorizontal, Edit, Trash2, Loader2 } from "lucide-react";
import Link from "next/link";
import { getMedicinesAction } from "@/actions/medicine.actions";
import { Medicine } from "@/lib/types";

export default function MedicinesPage() {
  const [medicines, setMedicines] = useState<Medicine[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  useEffect(() => {
    async function loadData() {
      const data = await getMedicinesAction();
      setMedicines(data);
      setLoading(false);
    }
    loadData();
  }, []);

  const filteredMedicines = medicines.filter(m => 
    m.name.toLowerCase().includes(search.toLowerCase()) || 
    (m.generic_name && m.generic_name.toLowerCase().includes(search.toLowerCase()))
  );
  return (
    <div className="p-8 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Medicines</h1>
          <p className="text-muted-foreground mt-1">Manage your pharmacy directory and catalog.</p>
        </div>
        <Link 
          href="/medicines/add" 
          className="flex items-center bg-primary text-primary-foreground px-4 py-2 rounded-lg font-medium hover:bg-primary/90 transition-colors"
        >
          <Plus className="h-4 w-4 mr-2" />
          Add Medicine
        </Link>
      </div>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
          <div className="flex items-center space-x-2 w-full max-w-sm border border-border rounded-lg bg-background px-3 py-2">
            <Search className="h-4 w-4 text-muted-foreground" />
            <input 
              type="text" 
              placeholder="Search by brand or generic name..." 
              className="w-full bg-transparent outline-none text-sm placeholder:text-muted-foreground"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <button className="flex items-center px-3 py-2 border border-border rounded-lg text-sm font-medium hover:bg-muted transition-colors">
            <Filter className="h-4 w-4 mr-2" />
            Filters
          </button>
        </CardHeader>
        <CardContent className="mt-4">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Code</TableHead>
                <TableHead>Name</TableHead>
                <TableHead>Generic</TableHead>
                <TableHead>Category</TableHead>
                <TableHead>Stock</TableHead>
                <TableHead>Price</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {loading ? (
                <TableRow>
                  <TableCell colSpan={8} className="text-center h-32">
                    <Loader2 className="h-6 w-6 animate-spin mx-auto text-muted-foreground" />
                  </TableCell>
                </TableRow>
              ) : filteredMedicines.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={8} className="text-center h-32 text-muted-foreground">
                    No medicines found.
                  </TableCell>
                </TableRow>
              ) : filteredMedicines.map((med) => {
                const status = med.stock === 0 ? 'Out of Stock' : med.stock <= med.min_stock_level ? 'Low Stock' : 'In Stock';
                return (
                  <TableRow key={med.id}>
                    <TableCell className="font-medium text-muted-foreground">{med.id}</TableCell>
                    <TableCell className="font-bold">{med.name}</TableCell>
                    <TableCell>{med.generic_name}</TableCell>
                    <TableCell>{med.category_name || 'General'}</TableCell>
                    <TableCell>{med.stock}</TableCell>
                    <TableCell>${Number(med.selling_price).toFixed(2)}</TableCell>
                    <TableCell>
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                        status === 'In Stock' ? 'bg-secondary/20 text-secondary' :
                        status === 'Low Stock' ? 'bg-warning/20 text-warning' :
                        'bg-destructive/20 text-destructive'
                      }`}>
                        {status}
                      </span>
                    </TableCell>
                    <TableCell className="text-right">
                      <button className="p-2 text-muted-foreground hover:text-foreground transition-colors">
                        <MoreHorizontal className="h-4 w-4" />
                      </button>
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
