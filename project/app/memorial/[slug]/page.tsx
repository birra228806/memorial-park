'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { supabase, Memorial, Tribute } from '@/lib/supabase/client';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { Input } from '@/components/ui/input';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Candle } from '@/components/animations/candle';
import { FallingPetals } from '@/components/animations/falling-petals';
import { Butterfly } from '@/components/animations/butterfly';
import { MemorialChat } from '@/components/chat/memorial-chat';
import { Flame, Flower2, MessageSquare, Heart, Calendar, MapPin, ShoppingBag, ArrowLeft } from 'lucide-react';
import { format } from 'date-fns';
import { es } from 'date-fns/locale';
import { toast } from 'sonner';

export default function MemorialPage() {
  const params = useParams();
  const router = useRouter();
  const slug = params.slug as string;

  const [memorial, setMemorial] = useState<Memorial | null>(null);
  const [tributes, setTributes] = useState<Tribute[]>([]);
  const [loading, setLoading] = useState(true);
  const [showTributeModal, setShowTributeModal] = useState(false);
  const [tributeType, setTributeType] = useState<'candle' | 'flower' | 'message'>('candle');
  const [tributeContent, setTributeContent] = useState('');
  const [authorName, setAuthorName] = useState('');

  useEffect(() => {
    loadMemorial();
    trackVisit();
  }, [slug]);

  const loadMemorial = async () => {
    try {
      const { data: memorialData, error: memorialError } = await (supabase as any)
        .from('memorials')
        .select('*')
        .eq('slug', slug)
        .maybeSingle();

      if (memorialError) throw memorialError;
      setMemorial(memorialData);

      if (memorialData) {
        const { data: tributesData } = await (supabase as any)
          .from('tributes')
          .select('*')
          .eq('memorial_id', memorialData.id)
          .order('created_at', { ascending: false });

        setTributes(tributesData || []);
      }
    } catch (error) {
      console.error('Error loading memorial:', error);
    } finally {
      setLoading(false);
    }
  };

  const trackVisit = async () => {
    try {
      const { data: memorialData } = await (supabase as any)
        .from('memorials')
        .select('id')
        .eq('slug', slug)
        .maybeSingle();

      if (memorialData) {
        await (supabase as any).from('visits').insert({
          memorial_id: memorialData.id,
          user_agent: navigator.userAgent,
          referrer: document.referrer,
        });
      }
    } catch (error) {
      console.error('Error tracking visit:', error);
    }
  };

  const handleAddTribute = async () => {
    if (!memorial || !authorName.trim()) {
      toast.error('Por favor ingresa tu nombre');
      return;
    }

    if (tributeType === 'message' && !tributeContent.trim()) {
      toast.error('Por favor escribe un mensaje');
      return;
    }

    try {
      const { error } = await (supabase as any).from('tributes').insert({
        memorial_id: memorial.id,
        type: tributeType,
        content: tributeContent || null,
        author_name: authorName,
      });

      if (error) throw error;

      toast.success('Tu tributo ha sido agregado con amor');
      setShowTributeModal(false);
      setTributeContent('');
      setAuthorName('');
      loadMemorial();
    } catch (error) {
      console.error('Error adding tribute:', error);
      toast.error('Hubo un error. Intenta nuevamente.');
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-sky-50 to-blue-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <p className="text-gray-600">Cargando memorial...</p>
        </div>
      </div>
    );
  }

  if (!memorial) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-sky-50 to-blue-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-3xl font-bold mb-4 text-gray-800">
            Memorial no encontrado
          </h1>
          <p className="text-gray-600 mb-8">
            Este memorial no existe o ha sido eliminado.
          </p>
          <Button onClick={() => router.push('/')}>
            Volver al Inicio
          </Button>
        </div>
      </div>
    );
  }

  const candles = tributes.filter((t) => t.type === 'candle');
  const messages = tributes.filter((t) => t.type === 'message');

  return (
    <>
      <FallingPetals />
      <Butterfly color="#60A5FA" />
      <Butterfly color="#C084FC" />

      <div className="min-h-screen bg-gradient-to-b from-sky-50 via-white to-blue-50">
        <div
          className="h-64 bg-cover bg-center relative"
          style={{
            backgroundImage: memorial.cover_photo_url
              ? `url(${memorial.cover_photo_url})`
              : 'linear-gradient(to bottom, rgb(56, 189, 248), rgb(59, 130, 246))',
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-b from-transparent to-white/90" />
          <Button
            onClick={() => router.push('/')}
            variant="ghost"
            className="absolute top-4 left-4 bg-white/90 hover:bg-white"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Inicio
          </Button>
        </div>

        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 -mt-32 relative z-10">
          <div className="text-center mb-12">
            {memorial.photo_url && (
              <img
                src={memorial.photo_url}
                alt={memorial.full_name}
                className="w-48 h-48 rounded-full border-8 border-white shadow-2xl mx-auto mb-6 object-cover"
              />
            )}
            <h1 className="text-5xl font-bold mb-4 text-gray-800">
              {memorial.full_name}
            </h1>

            {(memorial.date_of_birth || memorial.date_of_passing) && (
              <div className="flex items-center justify-center gap-4 text-gray-600 mb-4">
                {memorial.date_of_birth && (
                  <div className="flex items-center gap-2">
                    <Calendar className="w-5 h-5" />
                    <span>
                      {format(new Date(memorial.date_of_birth), 'dd MMMM yyyy', {
                        locale: es,
                      })}
                    </span>
                  </div>
                )}
                {memorial.date_of_birth && memorial.date_of_passing && (
                  <span>-</span>
                )}
                {memorial.date_of_passing && (
                  <span>
                    {format(new Date(memorial.date_of_passing), 'dd MMMM yyyy', {
                      locale: es,
                    })}
                  </span>
                )}
              </div>
            )}

            {memorial.location && (
              <div className="flex items-center justify-center gap-2 text-gray-600">
                <MapPin className="w-5 h-5" />
                <span>{memorial.location}</span>
              </div>
            )}
          </div>

          {memorial.bio && (
            <Card className="mb-8 bg-white/80 backdrop-blur-sm">
              <CardContent className="p-8">
                <h2 className="text-2xl font-bold mb-4 text-gray-800">
                  Su Historia
                </h2>
                <p className="text-gray-700 leading-relaxed whitespace-pre-wrap">
                  {memorial.bio}
                </p>
              </CardContent>
            </Card>
          )}

          <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 mb-8">
            <Button
              size="lg"
              onClick={() => {
                setTributeType('candle');
                setShowTributeModal(true);
              }}
              className="bg-gradient-to-r from-amber-400 to-orange-500 hover:from-amber-500 hover:to-orange-600 text-white h-20"
            >
              <Flame className="w-6 h-6 mr-2" />
              Encender Vela
            </Button>
            <Button
              size="lg"
              onClick={() => {
                setTributeType('flower');
                setShowTributeModal(true);
              }}
              className="bg-gradient-to-r from-pink-400 to-rose-500 hover:from-pink-500 hover:to-rose-600 text-white h-20"
            >
              <Flower2 className="w-6 h-6 mr-2" />
              Dejar Flores
            </Button>
            <Button
              size="lg"
              onClick={() => {
                setTributeType('message');
                setShowTributeModal(true);
              }}
              className="bg-gradient-to-r from-blue-400 to-sky-500 hover:from-blue-500 hover:to-sky-600 text-white h-20"
            >
              <MessageSquare className="w-6 h-6 mr-2" />
              Dejar Mensaje
            </Button>
            <Button
              size="lg"
              onClick={() => router.push(`/store/${memorial.id}`)}
              className="bg-gradient-to-r from-purple-400 to-indigo-500 hover:from-purple-500 hover:to-indigo-600 text-white h-20"
            >
              <ShoppingBag className="w-6 h-6 mr-2" />
              Tienda
            </Button>
          </div>

          {candles.length > 0 && (
            <Card className="mb-8 bg-white/80 backdrop-blur-sm">
              <CardContent className="p-8">
                <h2 className="text-2xl font-bold mb-6 text-gray-800 flex items-center gap-2">
                  <Flame className="w-6 h-6 text-orange-500" />
                  Velas Encendidas ({candles.length})
                </h2>
                <div className="flex flex-wrap gap-6">
                  {candles.map((candle) => (
                    <div key={candle.id}>
                      <Candle
                        authorName={candle.author_name}
                        isEternal={candle.is_eternal}
                      />
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}

          {messages.length > 0 && (
            <Card className="mb-8 bg-white/80 backdrop-blur-sm">
              <CardContent className="p-8">
                <h2 className="text-2xl font-bold mb-6 text-gray-800 flex items-center gap-2">
                  <Heart className="w-6 h-6 text-red-500" />
                  Mensajes de Amor ({messages.length})
                </h2>
                <div className="space-y-4">
                  {messages.map((message) => (
                    <div
                      key={message.id}
                      className="bg-gradient-to-r from-blue-50 to-sky-50 p-6 rounded-xl border border-blue-100"
                    >
                      <p className="text-gray-700 mb-3 whitespace-pre-wrap">
                        {message.content}
                      </p>
                      <div className="flex items-center justify-between text-sm">
                        <span className="font-semibold text-blue-600">
                          - {message.author_name}
                        </span>
                        <span className="text-gray-500">
                          {format(new Date(message.created_at), 'dd MMM yyyy', {
                            locale: es,
                          })}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </div>

      <Dialog open={showTributeModal} onOpenChange={setShowTributeModal}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>
              {tributeType === 'candle' && 'Encender una Vela'}
              {tributeType === 'flower' && 'Dejar Flores'}
              {tributeType === 'message' && 'Dejar un Mensaje'}
            </DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-2">Tu Nombre</label>
              <Input
                value={authorName}
                onChange={(e) => setAuthorName(e.target.value)}
                placeholder="¿Cómo te llamas?"
              />
            </div>
            {tributeType === 'message' && (
              <div>
                <label className="block text-sm font-medium mb-2">
                  Tu Mensaje
                </label>
                <Textarea
                  value={tributeContent}
                  onChange={(e) => setTributeContent(e.target.value)}
                  placeholder="Comparte un recuerdo, una oración o unas palabras de amor..."
                  rows={4}
                />
              </div>
            )}
            <Button
              onClick={handleAddTribute}
              className="w-full bg-gradient-to-r from-blue-500 to-sky-600 hover:from-blue-600 hover:to-sky-700"
            >
              Agregar Tributo
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      <MemorialChat memorialId={memorial.id} memorialName={memorial.full_name} />
    </>
  );
}
