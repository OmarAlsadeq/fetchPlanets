"use client";

import { useEffect, useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectTrigger,
  SelectContent,
  SelectItem,
  SelectValue,
} from "@/components/ui/select";

interface Deal {
  id: string;
  title: string;
  description: string;
  price: string;
  tags: string[];
  boosted?: boolean;
}

export default function AdminDealsPage() {
  const [deals, setDeals] = useState<Deal[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [sortOption, setSortOption] = useState("newest");
  const router = useRouter();

  useEffect(() => {
    const fetchDeals = async () => {
      const res = await fetch("/api/deals");
      const data = await res.json();
      setDeals(data);
    };
    fetchDeals();
  }, []);

  const deleteDeal = async (id: string) => {
    await fetch(`/api/deals/${id}`, { method: "DELETE" });
    setDeals((prev) => prev.filter((deal) => deal.id !== id));
  };

  const toggleBoost = async (id: string, boosted: boolean) => {
    const res = await fetch(`/api/deals/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ boosted }),
    });

    if (res.ok) {
      setDeals((prev) =>
        prev.map((deal) =>
          deal.id === id ? { ...deal, boosted } : deal
        )
      );
    } else {
      alert("Failed to update boost status.");
    }
  };

  const filteredAndSortedDeals = deals
    .filter((deal) =>
      [deal.title, deal.description, deal.tags.join(" ")].some((text) =>
        text.toLowerCase().includes(searchQuery.toLowerCase())
      )
    )
    .sort((a, b) => {
      const priceA = parseFloat(a.price.replace("$", ""));
      const priceB = parseFloat(b.price.replace("$", ""));
      if (sortOption === "newest") return b.id.localeCompare(a.id);
      if (sortOption === "oldest") return a.id.localeCompare(b.id);
      if (sortOption === "low") return priceA - priceB;
      if (sortOption === "high") return priceB - priceA;
      return 0;
    });

  return (
    <div className="min-h-screen bg-gray-50 p-4">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
        <h1 className="text-2xl font-bold">Manage Deals</h1>

        <div className="flex flex-col md:flex-row gap-2">
          <Input
            placeholder="Search deals..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full md:w-64"
          />

          <Select value={sortOption} onValueChange={setSortOption}>
            <SelectTrigger className="md:w-48">
              <SelectValue placeholder="Sort by" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="newest">Newest</SelectItem>
              <SelectItem value="oldest">Oldest</SelectItem>
              <SelectItem value="low">Price Low → High</SelectItem>
              <SelectItem value="high">Price High → Low</SelectItem>
            </SelectContent>
          </Select>

          <Button onClick={() => router.push("/admin/deals/new")}>
            ➕ New Deal
          </Button>
        </div>
      </div>

      <div className="space-y-4">
        {filteredAndSortedDeals.length === 0 ? (
          <p className="text-gray-500">No matching deals.</p>
        ) : (
          filteredAndSortedDeals.map((deal) => (
            <Card key={deal.id} className="p-4">
              <h2 className="text-lg font-semibold">{deal.title}</h2>
              <p className="text-gray-500 text-sm mb-1">{deal.description}</p>
              <p className="text-black font-medium">{deal.price}</p>
              <div className="text-xs text-gray-400 mb-1">
                Tags: {deal.tags.join(", ")}
              </div>
              <div className="text-xs mb-2">
                Boosted:{" "}
                <span className={deal.boosted ? "text-green-600 font-semibold" : "text-gray-400"}>
                  {deal.boosted ? "Yes" : "No"}
                </span>
              </div>
              <div className="flex gap-2 flex-wrap">
                <Button
                  variant="outline"
                  onClick={() => router.push(`/admin/deals/edit/${deal.id}`)}
                >
                  Edit
                </Button>
                <Button
                  variant="destructive"
                  onClick={() => deleteDeal(deal.id)}
                >
                  Delete
                </Button>
                <Button
                  variant={deal.boosted ? "secondary" : "default"}
                  onClick={() => toggleBoost(deal.id, !deal.boosted)}
                >
                  {deal.boosted ? "Unboost" : "Boost"}
                </Button>
              </div>
            </Card>
          ))
        )}
      </div>
    </div>
  );
}
