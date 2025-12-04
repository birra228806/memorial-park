'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Heart, Flower2, Sparkles, Star, Video, Music, MessageCircle, Shield } from 'lucide-react';
import { Candle } from '@/components/animations/candle';
import { Butterfly } from '@/components/animations/butterfly';
import { FallingPetals } from '@/components/animations/falling-petals';
import { AuthModal } from '@/components/auth/auth-modal';
import { DemoTour } from '@/components/demo/demo-tour';

export default function Home() {
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [authMode, setAuthMode] = useState<'signin' | 'signup'>('signup');
  const [showDemo, setShowDemo] = useState(false);

  const features = [
    {
      icon: Flower2,
      title: 'Tributos Hermosos',
      description: 'Velas, flores, mensajes y más para honrar a tus seres queridos',
    },
    {
      icon: Video,
      title: 'Memorias en Video',
      description: 'Comparte videos y fotos especiales que durarán para siempre',
    },
    {
      icon: Star,
      title: 'Tributos Eternos',
      description: 'Dedica velas eternas, estrellas y mariposas que permanecerán siempre',
    },
    {
      icon: MessageCircle,
      title: 'Chat Inteligente',
      description: 'Un asistente que te acompaña y te ayuda en todo momento',
    },
    {
      icon: Music,
      title: 'Música Personalizada',
      description: 'Añade canciones especiales al memorial de tu ser querido',
    },
    {
      icon: Shield,
      title: '100% Seguro',
      description: 'Tus datos y recuerdos protegidos con la mejor tecnología',
    },
  ];

  return (
    <>
      <FallingPetals />

      <main className="min-h-screen bg-gradient-to-b from-sky-50 via-white to-blue-50">
        <nav className="bg-white/80 backdrop-blur-md border-b border-gray-200 sticky top-0 z-40">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center h-16">
              <div className="flex items-center gap-2">
                <Heart className="w-8 h-8 text-blue-500 fill-blue-500" />
                <span className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-sky-600 bg-clip-text text-transparent">
                  Memorial Park
                </span>
              </div>
              <div className="flex items-center gap-4">
                <Button
                  variant="ghost"
                  onClick={() => setShowDemo(true)}
                  className="hidden sm:flex"
                >
                  Ver Demo
                </Button>
                <Button
                  variant="ghost"
                  onClick={() => {
                    setAuthMode('signin');
                    setShowAuthModal(true);
                  }}
                >
                  Iniciar Sesión
                </Button>
                <Button
                  onClick={() => {
                    setAuthMode('signup');
                    setShowAuthModal(true);
                  }}
                  className="bg-gradient-to-r from-blue-500 to-sky-600 hover:from-blue-600 hover:to-sky-700"
                >
                  Crear Memorial
                </Button>
              </div>
            </div>
          </div>
        </nav>

        <section className="relative py-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
          <div className="absolute top-20 right-20">
            <Butterfly color="#60A5FA" />
          </div>
          <div className="absolute bottom-20 left-20 hidden lg:block">
            <Butterfly color="#C084FC" />
          </div>

          <div className="max-w-7xl mx-auto text-center">
            <div className="flex justify-center gap-8 mb-8">
              <Candle size="lg" isEternal />
              <Candle size="lg" />
              <Candle size="lg" isEternal />
            </div>

            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold mb-6 bg-gradient-to-r from-blue-600 via-sky-600 to-blue-700 bg-clip-text text-transparent leading-tight">
              Un Memorial Lleno de
              <br />
              Amor y Respeto
            </h1>

            <p className="text-xl sm:text-2xl text-gray-600 mb-8 max-w-3xl mx-auto leading-relaxed">
              Crea un espacio hermoso y eterno para honrar a tus seres queridos.
              Comparte recuerdos, enciende velas virtuales y mantén viva su memoria
              para siempre.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
              <Button
                size="lg"
                onClick={() => {
                  setAuthMode('signup');
                  setShowAuthModal(true);
                }}
                className="text-lg px-8 py-6 bg-gradient-to-r from-blue-500 to-sky-600 hover:from-blue-600 hover:to-sky-700 shadow-xl hover:shadow-2xl transition-all"
              >
                <Heart className="w-5 h-5 mr-2" />
                Crear Memorial Gratis
              </Button>
              <Button
                size="lg"
                variant="outline"
                onClick={() => setShowDemo(true)}
                className="text-lg px-8 py-6 border-2 border-blue-500 hover:bg-blue-50"
              >
                <Sparkles className="w-5 h-5 mr-2" />
                Ver Demo Interactiva
              </Button>
            </div>

            <div className="flex items-center justify-center gap-8 text-sm text-gray-600">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                <span>100% Gratis para Crear</span>
              </div>
              <div className="flex items-center gap-2">
                <Shield className="w-4 h-4" />
                <span>Seguro y Privado</span>
              </div>
            </div>
          </div>
        </section>

        <section className="py-20 bg-white/50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-4xl font-bold text-center mb-4 text-gray-800">
              Todo lo que Necesitas
            </h2>
            <p className="text-center text-gray-600 mb-12 text-lg">
              Herramientas hermosas y poderosas para crear el memorial perfecto
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {features.map((feature, index) => {
                const Icon = feature.icon;
                return (
                  <div
                    key={index}
                    className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 border border-blue-100"
                  >
                    <div className="w-14 h-14 bg-gradient-to-br from-blue-400 to-sky-500 rounded-2xl flex items-center justify-center mb-4">
                      <Icon className="w-7 h-7 text-white" />
                    </div>
                    <h3 className="text-xl font-bold mb-2 text-gray-800">
                      {feature.title}
                    </h3>
                    <p className="text-gray-600">{feature.description}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        <section className="py-20 bg-gradient-to-r from-blue-500 to-sky-600 text-white">
          <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
            <h2 className="text-4xl font-bold mb-6">
              Comienza Hoy de Forma Gratuita
            </h2>
            <p className="text-xl mb-8 text-blue-100">
              Crea un memorial hermoso en minutos. Sin tarjeta de crédito
              requerida.
            </p>
            <Button
              size="lg"
              onClick={() => {
                setAuthMode('signup');
                setShowAuthModal(true);
              }}
              className="text-lg px-8 py-6 bg-white text-blue-600 hover:bg-gray-100 shadow-xl"
            >
              Crear Tu Memorial Ahora
            </Button>
          </div>
        </section>

        <footer className="bg-gray-900 text-white py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row justify-between items-center">
              <div className="flex items-center gap-2 mb-4 md:mb-0">
                <Heart className="w-6 h-6 fill-white" />
                <span className="text-xl font-bold">Memorial Park</span>
              </div>
              <div className="text-gray-400 text-center">
                <p>Honrando Memorias con Amor y Tecnología</p>
                <p className="text-sm mt-2">© 2024 Memorial Park. Todos los derechos reservados.</p>
              </div>
            </div>
          </div>
        </footer>
      </main>

      <AuthModal
        isOpen={showAuthModal}
        onClose={() => setShowAuthModal(false)}
        mode={authMode}
      />

      {showDemo && <DemoTour onClose={() => setShowDemo(false)} />}
    </>
  );
}
