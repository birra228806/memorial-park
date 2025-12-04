'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { X, ArrowRight, Sparkles } from 'lucide-react';
import { Candle } from '@/components/animations/candle';
import { Star } from '@/components/animations/star';

interface DemoTourProps {
  onClose: () => void;
}

export function DemoTour({ onClose }: DemoTourProps) {
  const [step, setStep] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  const steps = [
    {
      title: 'Bienvenido al Tour de Memorial Park',
      description:
        'Te mostraremos cómo funciona esta hermosa plataforma para honrar a tus seres queridos.',
      action: 'Comenzar Tour',
    },
    {
      title: 'Crea un Memorial Hermoso',
      description:
        'En solo minutos, puedes crear un espacio personalizado con fotos, videos, biografía y toda la historia de tu ser querido. Es 100% gratis empezar.',
      action: 'Siguiente',
    },
    {
      title: 'Los Visitantes Dejan Tributos',
      description:
        'Tus familiares y amigos pueden encender velas virtuales, dejar flores, compartir mensajes emotivos y subir fotos de recuerdos especiales.',
      demo: 'candles',
      action: 'Continuar',
    },
    {
      title: 'Tributos Premium Eternos',
      description:
        'En nuestra tienda puedes adquirir velas eternas, estrellas dedicadas, mariposas con nombres, música personalizada y más. Todo se entrega automáticamente y permanece para siempre.',
      demo: 'stars',
      action: 'Ver Más',
    },
    {
      title: 'Chat Inteligente 24/7',
      description:
        'Un asistente virtual acompaña a cada visitante, responde preguntas, puede rezar oraciones y ayuda con todo lo necesario. Nunca estás solo.',
      action: 'Siguiente',
    },
    {
      title: 'Panel de Administrador',
      description:
        'Como dueño del memorial, tienes acceso a estadísticas completas: visitas por país, mensajes nuevos, análisis en tiempo real y mucho más.',
      action: 'Continuar',
    },
    {
      title: 'Seguro y Escalable',
      description:
        'Tu memorial puede recibir millones de visitas sin problemas. Toda la información está respaldada, segura y accesible para siempre.',
      action: 'Casi Listo',
    },
    {
      title: '¡Listo para Empezar!',
      description:
        'Ahora que conoces Memorial Park, estás listo para crear un espacio hermoso y eterno. Comienza gratis ahora mismo y honra a tu ser querido con amor.',
      action: 'Crear Mi Memorial',
    },
  ];

  const currentStep = steps[step];

  const nextStep = () => {
    if (step < steps.length - 1) {
      setIsAnimating(true);
      setTimeout(() => {
        setStep(step + 1);
        setIsAnimating(false);
      }, 300);
    } else {
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
      <div
        className={`bg-white rounded-3xl shadow-2xl max-w-3xl w-full p-8 relative transform transition-all duration-300 ${
          isAnimating ? 'scale-95 opacity-0' : 'scale-100 opacity-100'
        }`}
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 hover:bg-gray-100 rounded-full transition-colors"
        >
          <X className="w-6 h-6" />
        </button>

        <div className="mb-6">
          <div className="flex items-center gap-2 mb-4">
            <Sparkles className="w-6 h-6 text-blue-500" />
            <span className="text-sm font-semibold text-blue-600">
              Paso {step + 1} de {steps.length}
            </span>
          </div>
          <div className="w-full bg-gray-200 h-2 rounded-full overflow-hidden">
            <div
              className="bg-gradient-to-r from-blue-500 to-sky-600 h-full transition-all duration-500"
              style={{ width: `${((step + 1) / steps.length) * 100}%` }}
            />
          </div>
        </div>

        <div className="min-h-[300px] flex flex-col">
          <h2 className="text-3xl font-bold mb-4 text-gray-800">
            {currentStep.title}
          </h2>
          <p className="text-lg text-gray-600 mb-8 leading-relaxed">
            {currentStep.description}
          </p>

          {currentStep.demo === 'candles' && (
            <div className="flex justify-center gap-6 mb-8">
              <Candle size="lg" isEternal authorName="María" />
              <Candle size="lg" authorName="Carlos" />
              <Candle size="lg" isEternal authorName="Ana" />
              <Candle size="lg" authorName="José" />
            </div>
          )}

          {currentStep.demo === 'stars' && (
            <div className="flex justify-center gap-6 mb-8">
              <Star dedicatedTo="Mamá" message="Siempre en nuestros corazones" />
              <Star dedicatedTo="Abuela" message="Tu luz brilla eternamente" />
              <Star dedicatedTo="Papá" message="Te extrañamos cada día" />
              <Star dedicatedTo="Hermano" message="Nunca te olvidaremos" />
            </div>
          )}
        </div>

        <div className="flex gap-4 justify-end">
          {step > 0 && (
            <Button
              onClick={() => setStep(step - 1)}
              variant="outline"
              size="lg"
            >
              Atrás
            </Button>
          )}
          <Button
            onClick={nextStep}
            size="lg"
            className="bg-gradient-to-r from-blue-500 to-sky-600 hover:from-blue-600 hover:to-sky-700"
          >
            {currentStep.action}
            <ArrowRight className="w-5 h-5 ml-2" />
          </Button>
        </div>
      </div>
    </div>
  );
}
