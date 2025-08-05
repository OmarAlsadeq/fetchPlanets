// components/Header.tsx
'use client';

import Link from "next/link";
import { useSession, signOut } from "next-auth/react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { useCart } from "@/context/CartContext";
import { ShoppingCart, Menu } from "lucide-react";
import {
  Dialog,
  DialogTrigger,
  DialogContent,
  DialogClose,
  DialogTitle,
} from "@/components/ui/dialog";

export default function Header() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const { cart } = useCart();

  const handleSignIn = () => router.push("/auth/signin");
  const handleDashboard = () => {
    if (session?.user?.role === "admin") router.push("/dashboard/admin");
    else if (session?.user?.role === "client") router.push("/dashboard/client");
  };

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <header className="bg-green-900 text-white px-4 py-3">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-3">
        {/* Left: Hamburger + Logo */}
        <div className="flex items-center gap-3">
          <Dialog>
            <DialogTrigger asChild>
              <button>
                <Menu className="w-6 h-6" />
              </button>
            </DialogTrigger>

            <DialogContent
              className="fixed top-0 left-0 h-full w-64 bg-white text-black p-4 z-50 rounded-none border-none shadow-none translate-x-0 translate-y-0"
  showCloseButton={false}
>
  {/* Accessible hidden title */}
  <DialogTitle className="sr-only">Navigation Menu</DialogTitle>

  {/* Top row with title and close button */}
  <div className="flex items-center justify-between mb-4 border-b pb-2">
    <span className="text-lg font-semibold">Menu</span>
    <DialogClose asChild>
      <button className="text-2xl">&times;</button>
    </DialogClose>
  </div>
              <nav className="flex flex-col p-4 space-y-4">
                <Link href="/strains">Strains</Link>
                <Link href="/shop">Shop</Link>
                <Link href="/delivery">Delivery</Link>
                <Link href="/deals">Deals</Link>
                <Link href="/dispensaries">Dispensaries</Link>
                <Link href="/cbd">CBD Stores</Link>
                <Link href="/brands">Brands</Link>
                <Link href="/products">Products</Link>
                <Link href="/learn">Learn</Link>
              </nav>
            </DialogContent>
          </Dialog>
          <Link href="/" className="text-2xl font-bold">
            🌿 NIVA
          </Link>
        </div>

        {/* Center: Search */}
        <div className="flex flex-1 mx-4">
          <input
            type="text"
            placeholder="Search products, brands, dispensaries..."
            className="w-full px-3 py-2 rounded bg-white text-black placeholder-gray-500"
          />
        </div>

        {/* Right: Cart + User */}
        <div className="flex items-center gap-4">
          <Link href="/checkout" className="relative">
            <ShoppingCart className="w-6 h-6" />
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-2 bg-red-500 text-white text-xs rounded-full h-4 w-4 flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </Link>

          {status === "loading" ? null : session ? (
            <>
              <Button
                variant="outline"
                onClick={handleDashboard}
                className="border-white text-white hover:bg-green-800"
              >
                Dashboard
              </Button>
              <Button
                variant="ghost"
                onClick={() => signOut()}
                className="text-white hover:bg-green-800"
              >
                Sign Out
              </Button>
            </>
          ) : (
            <Button
              onClick={handleSignIn}
              className="bg-white text-green-900 hover:bg-gray-100"
            >
              Sign In
            </Button>
          )}
        </div>
      </div>
    </header>
  );
}
