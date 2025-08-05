// app/checkout/page.tsx
'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useCart, CartItem } from '@/context/CartContext';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import QRCode from 'react-qr-code';
import { Plus, Minus, Trash2 } from 'lucide-react';

export default function CheckoutPage() {
  const { cart, clearCart, addToCart, removeFromCart } = useCart();
  const router = useRouter();
  const [total, setTotal] = useState(0);

  // Recalculate total whenever cart changes
  useEffect(() => {
    const sum = cart.reduce((acc: number, item: CartItem) => {
      const price = parseFloat(item.price.replace(/[^0-9.]/g, ''));
      return acc + price * item.quantity;
    }, 0);
    setTotal(sum);
  }, [cart]);

  // If cart is empty, prompt user to browse deals
  if (cart.length === 0) {
    return (
      <div className="min-h-screen bg-white">
        <main className="p-8 max-w-md mx-auto text-center space-y-4">
          <h1 className="text-2xl font-bold">Your Bag Is Empty</h1>
          <Button onClick={() => router.push('/deals')}>Browse Deals</Button>
        </main>
      </div>
    );
  }

  // Simulate payment completion
  const handlePayment = () => {
    alert('✅ Payment successful! Thank you for your order.');
    clearCart();
    router.push('/deals');
  };

  // Decrement quantity or remove item
  const decrement = (item: CartItem) => {
    if (item.quantity === 1) {
      removeFromCart(item.id);
    } else {
      removeFromCart(item.id);
      for (let i = 0; i < item.quantity - 1; i++) {
        addToCart(item);
      }
    }
  };

  return (
    <div className="min-h-screen bg-white">
      <main className="p-6 max-w-2xl mx-auto space-y-6">
        <h1 className="text-2xl font-bold">Checkout</h1>

        {cart.map((item: CartItem) => (
          <Card key={item.id} className="flex items-center justify-between p-4">
            <div>
              <p className="font-medium">{item.title}</p>
              <div className="flex items-center space-x-2 mt-2">
                <Button variant="outline" size="icon" onClick={() => decrement(item)}>
                  <Minus className="w-4 h-4" />
                </Button>
                <span className="px-2">{item.quantity}</span>
                <Button variant="outline" size="icon" onClick={() => addToCart(item)}>
                  <Plus className="w-4 h-4" />
                </Button>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <p className="font-bold">
                ${(parseFloat(item.price.replace(/[^0-9.]/g, '')) * item.quantity).toFixed(2)}
              </p>
              <Button variant="ghost" size="icon" onClick={() => removeFromCart(item.id)}>
                <Trash2 className="w-4 h-4 text-red-500" />
              </Button>
            </div>
          </Card>
        ))}

        <div className="flex justify-between items-center text-lg font-semibold">
          <span>Total:</span>
          <span>${total.toFixed(2)}</span>
        </div>

        <div className="p-4 border rounded flex justify-center">
          <QRCode value="https://niva.app/pay" size={128} />
        </div>

        <Button className="w-full" size="lg" onClick={handlePayment}>
          Complete Payment
        </Button>
      </main>
    </div>
  );
}
