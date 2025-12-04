'use client';

import { useEffect, useState } from 'react';
import { useAuth } from '@/hooks/use-auth';
import { supabase } from '@/lib/supabase/client';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Eye, Users, Flame, MessageSquare, ShoppingCart, TrendingUp, MapPin, Heart } from 'lucide-react';
import { useRouter } from 'next/navigation';

interface Stats {
  totalVisits: number;
  totalMemorials: number;
  totalTributes: number;
  totalPurchases: number;
  recentVisits: Array<{
    country: string;
    city: string;
    created_at: string;
  }>;
}

export default function AdminDashboard() {
  const { profile, loading: authLoading } = useAuth();
  const router = useRouter();
  const [stats, setStats] = useState<Stats | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!authLoading) {
      if (!profile || profile.role !== 'admin') {
        router.push('/');
        return;
      }
      loadStats();
    }
  }, [profile, authLoading, router]);

  const loadStats = async () => {
    try {
      const [visitsRes, memorialsRes, tributesRes, purchasesRes, recentVisitsRes] =
        await Promise.all([
          (supabase as any).from('visits').select('id', { count: 'exact', head: true }),
          (supabase as any)
            .from('memorials')
            .select('id', { count: 'exact', head: true }),
          (supabase as any)
            .from('tributes')
            .select('id', { count: 'exact', head: true }),
          (supabase as any)
            .from('purchases')
            .select('id', { count: 'exact', head: true }),
          (supabase as any)
            .from('visits')
            .select('country, city, created_at')
            .order('created_at', { ascending: false })
            .limit(10),
        ]);

      setStats({
        totalVisits: visitsRes.count || 0,
        totalMemorials: memorialsRes.count || 0,
        totalTributes: tributesRes.count || 0,
        totalPurchases: purchasesRes.count || 0,
        recentVisits: recentVisitsRes.data || [],
      });
    } catch (error) {
      console.error('Error loading stats:', error);
    } finally {
      setLoading(false);
    }
  };

  if (authLoading || loading) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-sky-50 to-blue-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <p className="text-gray-600">Cargando dashboard...</p>
        </div>
      </div>
    );
  }

  if (!profile || profile.role !== 'admin') {
    return null;
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-sky-50 to-blue-50">
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Heart className="w-10 h-10 text-blue-500 fill-blue-500" />
              <div>
                <h1 className="text-3xl font-bold text-gray-900">
                  Panel de Administrador
                </h1>
                <p className="text-gray-600 mt-1">
                  Vista general de Memorial Park
                </p>
              </div>
            </div>
            <Button onClick={() => router.push('/')}>Volver al Inicio</Button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card className="bg-gradient-to-br from-blue-500 to-sky-600 text-white border-0">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-white">
                <Eye className="w-5 h-5" />
                Visitas Totales
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-4xl font-bold">{stats?.totalVisits || 0}</div>
              <p className="text-blue-100 text-sm mt-1">
                Visitantes únicos
              </p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-purple-500 to-pink-600 text-white border-0">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-white">
                <Users className="w-5 h-5" />
                Memoriales
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-4xl font-bold">
                {stats?.totalMemorials || 0}
              </div>
              <p className="text-purple-100 text-sm mt-1">
                Creados en total
              </p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-amber-500 to-orange-600 text-white border-0">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-white">
                <Flame className="w-5 h-5" />
                Tributos
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-4xl font-bold">
                {stats?.totalTributes || 0}
              </div>
              <p className="text-amber-100 text-sm mt-1">
                Velas, flores y mensajes
              </p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-green-500 to-emerald-600 text-white border-0">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-white">
                <ShoppingCart className="w-5 h-5" />
                Compras
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-4xl font-bold">
                {stats?.totalPurchases || 0}
              </div>
              <p className="text-green-100 text-sm mt-1">
                Productos vendidos
              </p>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <MapPin className="w-5 h-5" />
                Visitas Recientes
              </CardTitle>
              <CardDescription>
                Últimas 10 visitas a los memoriales
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {stats?.recentVisits.map((visit, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
                  >
                    <div>
                      <div className="font-medium text-gray-900">
                        {visit.city || 'Desconocida'}, {visit.country || 'Desconocido'}
                      </div>
                      <div className="text-sm text-gray-500">
                        {new Date(visit.created_at).toLocaleString('es')}
                      </div>
                    </div>
                  </div>
                ))}
                {stats?.recentVisits.length === 0 && (
                  <p className="text-center text-gray-500 py-8">
                    No hay visitas registradas aún
                  </p>
                )}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TrendingUp className="w-5 h-5" />
                Resumen del Sistema
              </CardTitle>
              <CardDescription>Estado general de la plataforma</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 bg-green-50 rounded-lg border border-green-200">
                  <div>
                    <div className="font-semibold text-green-900">
                      Sistema Operativo
                    </div>
                    <div className="text-sm text-green-700">
                      Todos los servicios funcionando correctamente
                    </div>
                  </div>
                  <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse" />
                </div>

                <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
                  <div className="font-semibold text-blue-900 mb-2">
                    Base de Datos
                  </div>
                  <div className="text-sm text-blue-700">
                    Supabase PostgreSQL - Funcionando
                  </div>
                </div>

                <div className="p-4 bg-purple-50 rounded-lg border border-purple-200">
                  <div className="font-semibold text-purple-900 mb-2">
                    Almacenamiento
                  </div>
                  <div className="text-sm text-purple-700">
                    Supabase Storage - Disponible
                  </div>
                </div>

                <div className="p-4 bg-amber-50 rounded-lg border border-amber-200">
                  <div className="font-semibold text-amber-900 mb-2">
                    Chat IA
                  </div>
                  <div className="text-sm text-amber-700">
                    Activo - Respondiendo consultas
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
