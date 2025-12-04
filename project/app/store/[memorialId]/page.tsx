'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { supabase, Product, Memorial } from '@/lib/supabase/client';
import { ProductCard } from '@/components/store/product-card';
import { Button } from '@/components/ui/button';
import { ArrowLeft, ShoppingBag } from 'lucide-react';
import { useAuth } from '@/hooks/use-auth';
import { AuthModal } from '@/components/auth/auth-modal';
import { toast } from 'sonner';

export default function StorePage() {
  const params = useParams();
  const router = useRouter();
  const memorialId = params.memorialId as string;
  const { user } = useAuth();

  const [products, setProducts] = useState<Product[]>([]);
  const [memorial, setMemorial] = useState<Memorial | null>(null);
  const [loading, setLoading] = useState(true);
  const [showAuthModal, setShowAuthModal] = useState(false);

  useEffect(() => {
    loadData();
  }, [memorialId]);

  const loadData = async () => {
    try {
      const [productsRes, memorialRes] = await Promise.all([
        (supabase as any).from('products').select('*').eq('is_active', true),
        (supabase as any).from('memorials').select('*').eq('id', memorialId).maybeSingle(),
      ]);

      setProducts(productsRes.data || []);
      setMemorial(memorialRes.data);
    } catch (error) {
      console.error('Error loading store:', error);
    } finally {
      setLoading(false);
    }
  };

  const handlePurchase = async (product: Product) => {
    if (!user) {
      setShowAuthModal(true);
      toast.error('Debes iniciar sesión para comprar');
      return;
    }

    if (!memorial) {
      toast.error('Memorial no encontrado');
      return;
    }

    try {
      const { error } = await (supabase as any).from('purchases').insert({
        user_id: user.id,
        memorial_id: memorial.id,
        product_id: product.id,
        amount: product.price,
        currency: 'USD',
        status: 'completed',
      });

      if (error) throw error;

      await (supabase as any).from('tributes').insert({
        memorial_id: memorial.id,
        user_id: user.id,
        type: product.type.includes('candle')
          ? 'candle'
          : product.type.includes('flower')
          ? 'flower'
          : 'message',
        author_name: user.email || 'Anónimo',
        is_eternal: product.duration_days === null,
        expires_at: product.duration_days
          ? new Date(Date.now() + product.duration_days * 24 * 60 * 60 * 1000).toISOString()
          : null,
      });

      toast.success('¡Compra exitosa! Tu tributo ha sido agregado al memorial.');

      setTimeout(() => {
        router.push(`/memorial/${memorial.slug}`);
      }, 2000);
    } catch (error) {
      console.error('Error processing purchase:', error);
      toast.error('Hubo un error procesando tu compra. Intenta nuevamente.');
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-sky-50 to-blue-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <p className="text-gray-600">Cargando tienda...</p>
        </div>
      </div>
    );
  }

  return (
    <>
      <div className="min-h-screen bg-gradient-to-b from-sky-50 to-blue-50">
        <div className="bg-white border-b border-gray-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
            <Button
              variant="ghost"
              onClick={() =>
                router.push(memorial?.slug ? `/memorial/${memorial.slug}` : '/')
              }
              className="mb-4"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Volver al Memorial
            </Button>
            <div className="flex items-center gap-3">
              <ShoppingBag className="w-10 h-10 text-blue-500" />
              <div>
                <h1 className="text-3xl font-bold text-gray-900">
                  Tienda de Tributos
                </h1>
                <p className="text-gray-600 mt-1">
                  Tributos especiales y eternos para {memorial?.full_name}
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="bg-blue-50 border border-blue-200 rounded-xl p-6 mb-8">
            <h2 className="text-xl font-bold text-blue-900 mb-2">
              ¿Cómo funciona la tienda?
            </h2>
            <p className="text-blue-700">
              Compra tributos especiales que se agregarán automáticamente al
              memorial. Los tributos eternos permanecerán para siempre, mientras que
              otros tienen una duración específica. Todos los pagos son seguros y se
              procesan instantáneamente.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {products.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onPurchase={handlePurchase}
              />
            ))}
          </div>

          {products.length === 0 && (
            <div className="text-center py-16">
              <p className="text-gray-500 text-lg">
                No hay productos disponibles en este momento.
              </p>
            </div>
          )}
        </div>
      </div>

      <AuthModal
        isOpen={showAuthModal}
        onClose={() => setShowAuthModal(false)}
        mode="signup"
      />
    </>
  );
}
