'use client';

import { Product } from '@/lib/supabase/client';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import * as Icons from 'lucide-react';
import { useState } from 'react';

interface ProductCardProps {
  product: Product;
  onPurchase: (product: Product) => void;
}

export function ProductCard({ product, onPurchase }: ProductCardProps) {
  const [isLoading, setIsLoading] = useState(false);

  const IconComponent = product.icon && (Icons as any)[product.icon]
    ? (Icons as any)[product.icon]
    : Icons.Package;

  const handlePurchase = async () => {
    setIsLoading(true);
    try {
      await onPurchase(product);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Card className="hover:shadow-xl transition-all duration-300 hover:scale-105 bg-gradient-to-br from-white to-blue-50/30 border-blue-100">
      <CardHeader>
        <div className="w-16 h-16 mx-auto mb-3 bg-gradient-to-br from-blue-400 to-blue-600 rounded-2xl flex items-center justify-center">
          <IconComponent className="w-8 h-8 text-white" />
        </div>
        <CardTitle className="text-center text-lg">{product.name}</CardTitle>
        <CardDescription className="text-center">
          {product.description}
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="text-center">
          <div className="text-3xl font-bold text-blue-600">
            ${product.price.toFixed(2)}
          </div>
          {product.duration_days && (
            <div className="text-sm text-gray-500 mt-1">
              Duración: {product.duration_days} días
            </div>
          )}
          {!product.duration_days && (
            <div className="text-sm text-amber-600 font-semibold mt-1 flex items-center justify-center gap-1">
              <Icons.Infinity className="w-4 h-4" />
              Eterno
            </div>
          )}
        </div>
      </CardContent>
      <CardFooter>
        <Button
          onClick={handlePurchase}
          disabled={isLoading}
          className="w-full bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700"
        >
          {isLoading ? 'Procesando...' : 'Comprar Ahora'}
        </Button>
      </CardFooter>
    </Card>
  );
}
