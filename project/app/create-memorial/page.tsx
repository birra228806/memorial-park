'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/hooks/use-auth';
import { supabase } from '@/lib/supabase/client';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Heart, ArrowLeft } from 'lucide-react';
import { toast } from 'sonner';

export default function CreateMemorialPage() {
  const router = useRouter();
  const { user, loading: authLoading } = useAuth();
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    fullName: '',
    dateOfBirth: '',
    dateOfPassing: '',
    location: '',
    bio: '',
    slug: '',
  });

  useEffect(() => {
    if (!authLoading && !user) {
      router.push('/');
      toast.error('Debes iniciar sesión para crear un memorial');
    }
  }, [user, authLoading, router]);

  const generateSlug = (name: string) => {
    return name
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!user) {
      toast.error('Debes iniciar sesión');
      return;
    }

    if (!formData.fullName.trim()) {
      toast.error('El nombre es obligatorio');
      return;
    }

    setLoading(true);

    try {
      const slug = formData.slug || generateSlug(formData.fullName);

      const { data: existingMemorial } = await (supabase as any)
        .from('memorials')
        .select('id')
        .eq('slug', slug)
        .maybeSingle();

      if (existingMemorial) {
        toast.error('Ya existe un memorial con ese nombre. Prueba con otro.');
        setLoading(false);
        return;
      }

      const { data, error } = await (supabase as any)
        .from('memorials')
        .insert([
          {
            owner_id: user.id,
            full_name: formData.fullName,
            date_of_birth: formData.dateOfBirth || null,
            date_of_passing: formData.dateOfPassing || null,
            location: formData.location || null,
            bio: formData.bio || null,
            slug,
            is_public: true,
          },
        ])
        .select()
        .single();

      if (error) throw error;

      toast.success('¡Memorial creado exitosamente!');

      setTimeout(() => {
        router.push(`/memorial/${slug}`);
      }, 1500);
    } catch (error: any) {
      console.error('Error creating memorial:', error);
      toast.error(error.message || 'Hubo un error creando el memorial');
    } finally {
      setLoading(false);
    }
  };

  if (authLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-sky-50 to-blue-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <p className="text-gray-600">Cargando...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-sky-50 to-blue-50">
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <Button
            variant="ghost"
            onClick={() => router.push('/')}
            className="mb-4"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Volver al Inicio
          </Button>
          <div className="flex items-center gap-3">
            <Heart className="w-10 h-10 text-blue-500 fill-blue-500" />
            <div>
              <h1 className="text-3xl font-bold text-gray-900">
                Crear un Memorial
              </h1>
              <p className="text-gray-600 mt-1">
                Crea un espacio hermoso para honrar a tu ser querido
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <Card>
          <CardHeader>
            <CardTitle>Información del Memorial</CardTitle>
            <CardDescription>
              Completa la información básica. Podrás agregar fotos y más detalles
              después.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <Label htmlFor="fullName">
                  Nombre Completo <span className="text-red-500">*</span>
                </Label>
                <Input
                  id="fullName"
                  value={formData.fullName}
                  onChange={(e) => {
                    setFormData({
                      ...formData,
                      fullName: e.target.value,
                      slug: generateSlug(e.target.value),
                    });
                  }}
                  placeholder="Nombre completo de tu ser querido"
                  required
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="dateOfBirth">Fecha de Nacimiento</Label>
                  <Input
                    id="dateOfBirth"
                    type="date"
                    value={formData.dateOfBirth}
                    onChange={(e) =>
                      setFormData({ ...formData, dateOfBirth: e.target.value })
                    }
                  />
                </div>

                <div>
                  <Label htmlFor="dateOfPassing">Fecha de Fallecimiento</Label>
                  <Input
                    id="dateOfPassing"
                    type="date"
                    value={formData.dateOfPassing}
                    onChange={(e) =>
                      setFormData({ ...formData, dateOfPassing: e.target.value })
                    }
                  />
                </div>
              </div>

              <div>
                <Label htmlFor="location">Ubicación</Label>
                <Input
                  id="location"
                  value={formData.location}
                  onChange={(e) =>
                    setFormData({ ...formData, location: e.target.value })
                  }
                  placeholder="Ciudad, País"
                />
              </div>

              <div>
                <Label htmlFor="bio">Biografía / Historia</Label>
                <Textarea
                  id="bio"
                  value={formData.bio}
                  onChange={(e) =>
                    setFormData({ ...formData, bio: e.target.value })
                  }
                  placeholder="Cuéntanos sobre la vida y legado de tu ser querido..."
                  rows={6}
                />
              </div>

              <div>
                <Label htmlFor="slug">URL del Memorial</Label>
                <div className="flex items-center gap-2">
                  <span className="text-gray-500 text-sm">memorial-park.com/memorial/</span>
                  <Input
                    id="slug"
                    value={formData.slug}
                    onChange={(e) =>
                      setFormData({ ...formData, slug: e.target.value })
                    }
                    placeholder="nombre-del-memorial"
                  />
                </div>
                <p className="text-sm text-gray-500 mt-1">
                  Esta será la dirección web del memorial
                </p>
              </div>

              <div className="flex gap-4">
                <Button
                  type="submit"
                  disabled={loading}
                  className="flex-1 bg-gradient-to-r from-blue-500 to-sky-600 hover:from-blue-600 hover:to-sky-700"
                >
                  {loading ? 'Creando...' : 'Crear Memorial'}
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => router.push('/')}
                  disabled={loading}
                >
                  Cancelar
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
