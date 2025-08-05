"use client";

import { useEffect, useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Deal } from "@/types/next-auth";
import {
  Select,
  SelectTrigger,
  SelectContent,
  SelectItem,
  SelectValue,
} from "@/components/ui/select";

export default function SmartFeedPage() {
  const [deals, setDeals] = useState<Deal[]>([]);
  const [filters, setFilters] = useState<string[]>([]);
  const [activeFilters, setActiveFilters] = useState<string[]>([]);
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("Newest");
  const [showBoosted, setShowBoosted] = useState(false);

  useEffect(() => {
  // Fetch deals
  fetch("/api/deals")
    .then((res) => res.json())
    .then((data) => {
      console.log("✅ Deals fetched from /api/deals:", data);
      setDeals(data);
    })
    .catch((err) => {
      console.error("❌ Error fetching deals:", err);
    });

  // Fetch tags
  fetch("/api/tags")
    .then((res) => res.json())
    .then((data) => {
      console.log("✅ Tags fetched from /api/tags:", data);
      setFilters(data);
    })
    .catch((err) => {
      console.error("❌ Error fetching tags:", err);
    });
}, []);


  const toggleFilter = (tag: string) => {
    setActiveFilters((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]
    );
  };

  const clearFilters = () => setActiveFilters([]);

  const filteredDeals = deals
    .filter((deal) =>
      deal.title.toLowerCase().includes(search.toLowerCase()) ||
      deal.description.toLowerCase().includes(search.toLowerCase())
    )
    .filter((deal) =>
      activeFilters.length === 0 ||
      activeFilters.every((tag) => deal.tags.includes(tag))
    )
    .filter((deal) => (showBoosted ? deal.boosted : true))
    .sort((a, b) => {
      if (sort === "Price Low–High") {
        return (
          parseFloat(a.price.replace("$", "")) -
          parseFloat(b.price.replace("$", ""))
        );
      } else if (sort === "Price High–Low") {
        return (
          parseFloat(b.price.replace("$", "")) -
          parseFloat(a.price.replace("$", ""))
        );
      } else {
        return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
      }
    });

  const placeOrder = async (dealId: string) => {
  try {
    const res = await fetch("/api/orders", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ dealId }),
    });

    if (!res.ok) {
      const error = await res.json().catch(() => ({ error: "Server error" }));
      alert(`❌ Failed: ${error.error}`);
      return;
    }

    const data = await res.json();
    window.location.href = `/order-confirmation?orderId=${data.id}`;
  } catch (err) {
    console.error("❌ Order error:", err);
    alert("❌ Unexpected error placing order.");
  }
};


  return (
    <div className="min-h-screen bg-gray-50 p-4">
      <h1 className="text-2xl font-bold mb-4">Smart Feed</h1>

      <div className="flex flex-col md:flex-row gap-4 mb-4">
        <Input
          placeholder="Search deals..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full md:w-1/2 focus:ring-2 focus:ring-primary"
        />
        <Select value={sort} onValueChange={setSort}>
          <SelectTrigger className="w-full md:w-48">
            <SelectValue placeholder="Sort by" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="Newest">Newest</SelectItem>
            <SelectItem value="Price Low–High">Price Low–High</SelectItem>
            <SelectItem value="Price High–Low">Price High–Low</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="flex flex-wrap items-center gap-3 mb-4">
        <Button
          variant={showBoosted ? "default" : "outline"}
          onClick={() => setShowBoosted(!showBoosted)}
        >
          {showBoosted ? "Showing Boosted" : "All Deals"}
        </Button>
        {activeFilters.length > 0 && (
          <Button variant="ghost" onClick={clearFilters} className="text-sm">
            Clear Filters
          </Button>
        )}
      </div>

      <div className="flex flex-wrap gap-2 mb-4">
        {filters.map((filter) => (
          <Button
            key={filter}
            variant={activeFilters.includes(filter) ? "default" : "outline"}
            onClick={() => toggleFilter(filter)}
            className={activeFilters.includes(filter) ? "bg-primary text-white" : ""}
          >
            {filter}
          </Button>
        ))}
      </div>

      <div className="space-y-4">
        {filteredDeals.map((deal) => (
          <Card key={deal.id} className="p-4 space-y-2">
            <h2 className="text-lg font-semibold">{deal.title}</h2>
            <p className="text-gray-500 text-sm">{deal.description}</p>
            <p className="text-black font-medium">{deal.price}</p>
            <Button onClick={() => placeOrder(deal.id)}>Order</Button>
          </Card>
        ))}
      </div>
    </div>
  );
}
