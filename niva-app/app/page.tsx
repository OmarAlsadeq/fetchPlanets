// app/page.tsx
'use client';

import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Select, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import Image from 'next/image';
import { SelectContent } from '@radix-ui/react-select';
import { useKeenSlider } from "keen-slider/react";


export default function HomePage() {
  const { data: session } = useSession();
  const router = useRouter();

  const [sliderRef] = useKeenSlider<HTMLDivElement>({
  loop: true,
  slides: {
    perView: 1,
  },
});


  const goDashboard = () => {
    const role = session?.user.role;
    if (role === 'admin') router.push('/dashboard/admin');
    else if (role === 'client') router.push('/dashboard/client');
  };

  const handleSignIn = () => {
    router.push('/auth/signin');
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Top Nav */}
      

      {session && (
        <p className="text-sm text-gray-500 text-center mt-2">
          Logged in as <strong>{session.user.role}</strong>
        </p>
      )}

      {/* Main Content */}
      <main className="p-6 max-w-7xl mx-auto">
        {/* Slideshow */}
        <div ref={sliderRef} className="keen-slider mb-8 rounded-lg overflow-hidden">
          {/* Slide 1 */}
          <div className="keen-slider__slide flex items-center justify-center bg-green-100 h-64 relative">
            <div className="text-center">
              <h2 className="text-2xl font-bold mb-2">
                Discover your perfect cannabis products
              </h2>
              <p className="mb-4">
                Let our AI recommend strains and products matched to you.
              </p>
              <Button onClick={() => router.push("/onboarding")}>
                Fill Out the Form
              </Button>
            </div>
          </div>
          {/* Slide 2 */}
          <div className="keen-slider__slide flex items-center justify-center bg-green-200 h-64 relative">
            <div className="text-center">
              <h2 className="text-2xl font-bold mb-2">
                Exclusive Deals Await
              </h2>
              <p className="mb-4">
                Save up to 30% on your first order when you sign up today.
              </p>
              <Button onClick={() => router.push("/deals")}>
                Browse Deals
              </Button>
            </div>
          </div>
          {/* Slide 3 */}
          <div className="keen-slider__slide flex items-center justify-center bg-green-300 h-64 relative">
            <div className="text-center">
              <h2 className="text-2xl font-bold mb-2">
                Trusted Local Dispensaries
              </h2>
              <p className="mb-4">
                Shop from verified partners near you.
              </p>
              <Button onClick={() => router.push("/dispensaries")}>
                View Dispensaries
              </Button>
            </div>
          </div>
        </div>
        

        {/* Categories */}
        <nav className="flex justify-center gap-3 mb-8 flex-wrap">
          {['Flower', 'Vapes', 'Concentrates', 'Edibles', 'Topicals'].map((cat) => (
            <Button key={cat} variant="outline">
              {cat}
            </Button>
          ))}
        </nav>

        {/* Featured Deals */}
        <section>
          <h3 className="text-2xl font-semibold mb-4">Featured Deals</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              {
                name: 'Northern Lights',
                category: 'Flower',
                brand: 'Green House',
                price: '$35',
                image: '/images/northern-lights.png',
              },
              {
                name: 'Berry Gelato',
                category: 'Vape',
                brand: 'High Times',
                price: '$40',
                image: '/images/berry-gelato.png',
              },
              {
                name: 'Granddaddy Purple',
                category: 'Flower',
                brand: 'Herbal Supply',
                price: '$30',
                image: '/images/granddaddy-purple.png',
              },
              {
                name: 'Lemon Haze Gummies',
                category: 'Edibles',
                brand: 'Green Valley',
                price: '$25',
                image: '/images/lemon-haze.png',
              },
            ].map((product) => (
              <div
                key={product.name}
                className="border rounded-lg p-4 text-center shadow hover:shadow-md transition bg-white"
              >
                <Image
                  src={product.image}
                  alt={product.name}
                  width={100}
                  height={100}
                  className="mx-auto object-contain mb-2"
                />
                <h4 className="font-medium text-sm">{product.name}</h4>
                <p className="text-xs text-gray-500">
                  {product.category} • {product.brand}
                </p>
                <p className="text-base font-bold mt-1">{product.price}</p>
                <Button className="w-full mt-3">Add to Bag</Button>
              </div>
            ))}
          </div>
        </section>

        {/* Map + List Placeholder */}
        <section className="mt-12">
          <h3 className="text-2xl font-semibold mb-4">Nearby Dispensaries</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-gray-100 h-64 flex items-center justify-center rounded-lg">
              <p className="text-gray-500">[Map Component Here]</p>
            </div>
            <div className="space-y-4">
              {[1, 2, 3].map((i) => (
                <div
                  key={i}
                  className="border p-4 rounded-lg flex items-center justify-between bg-white"
                >
                  <div>
                    <p className="font-medium">Dispensary {i}</p>
                    <p className="text-sm text-gray-500">4.5 stars • 2.1 mi</p>
                  </div>
                  <Button variant="outline">View</Button>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* Footer Placeholder */}
      <footer className="bg-green-900 text-white p-6 mt-12">
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-4">
          <div>
            <h4 className="font-semibold mb-2">About</h4>
            <ul className="space-y-1 text-sm">
              <li>Company</li>
              <li>Careers</li>
              <li>Press</li>
              <li>Help Center</li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-2">Discover</h4>
            <ul className="space-y-1 text-sm">
              <li>Dispensaries</li>
              <li>Deals</li>
              <li>Brands</li>
              <li>Strains</li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-2">Legal</h4>
            <ul className="space-y-1 text-sm">
              <li>Terms of Use</li>
              <li>Privacy Policy</li>
              <li>Cookie Policy</li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-2">For Business</h4>
            <ul className="space-y-1 text-sm">
              <li>List Your Dispensary</li>
              <li>Brand Partnerships</li>
              <li>NivaTap for Retailers</li>
            </ul>
          </div>
        </div>
        <p className="text-center text-xs mt-4">© 2025 Niva. All rights reserved.</p>
      </footer>
    </div>
  );
}
