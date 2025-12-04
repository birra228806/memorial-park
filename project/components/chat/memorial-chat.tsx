'use client';

import { useState, useEffect, useRef } from 'react';
import { MessageCircle, Send, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { supabase } from '@/lib/supabase/client';

interface Message {
  id: string;
  message: string;
  is_ai: boolean;
  created_at: string;
}

interface MemorialChatProps {
  memorialId: string;
  memorialName: string;
}

export function MemorialChat({ memorialId, memorialName }: MemorialChatProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputMessage, setInputMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [sessionId] = useState(() => crypto.randomUUID());
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen && messages.length === 0) {
      const greeting = {
        id: crypto.randomUUID(),
        message: `Hola, bienvenido al memorial de ${memorialName}. Estoy aquí para acompañarte. ¿Te gustaría dejar un mensaje, encender una vela, o simplemente compartir un recuerdo?`,
        is_ai: true,
        created_at: new Date().toISOString(),
      };
      setMessages([greeting]);
    }
  }, [isOpen, memorialName, messages.length]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const getAIResponse = async (userMessage: string): Promise<string> => {
    const lowerMessage = userMessage.toLowerCase();

    if (
      lowerMessage.includes('vela') ||
      lowerMessage.includes('candle') ||
      lowerMessage.includes('luz')
    ) {
      return 'Qué hermoso gesto. Puedes encender una vela virtual haciendo clic en el botón "Encender una Vela" en el memorial. También tenemos velas eternas disponibles en nuestra tienda que permanecerán encendidas para siempre. ¿Te gustaría saber más?';
    }

    if (
      lowerMessage.includes('flores') ||
      lowerMessage.includes('flower') ||
      lowerMessage.includes('ramo')
    ) {
      return 'Las flores son un hermoso tributo. Puedes dejar un ramo de flores virtual en el memorial. Tenemos diferentes opciones en nuestra tienda, desde rosas hasta arreglos especiales. ¿Te gustaría ver las opciones disponibles?';
    }

    if (
      lowerMessage.includes('oración') ||
      lowerMessage.includes('rezar') ||
      lowerMessage.includes('prayer') ||
      lowerMessage.includes('pray')
    ) {
      return `Con mucho respeto, te acompaño en esta oración:\n\n"Que la luz eterna brille para ${memorialName}. Que descanse en paz y amor eterno. Que sus recuerdos vivan en nuestros corazones para siempre. Amén." 🙏\n\n¿Te gustaría agregar tu propia oración al memorial?`;
    }

    if (
      lowerMessage.includes('gracias') ||
      lowerMessage.includes('thank') ||
      lowerMessage.includes('bendiciones')
    ) {
      return 'Es un honor poder acompañarte en este momento. El amor y los recuerdos son eternos. ¿Hay algo más en lo que pueda ayudarte?';
    }

    if (
      lowerMessage.includes('mensaje') ||
      lowerMessage.includes('escribir') ||
      lowerMessage.includes('compartir')
    ) {
      return 'Puedes dejar un mensaje hermoso en el memorial usando el botón "Dejar un Mensaje". Tu mensaje será visible para todos los que visiten esta página y será un hermoso tributo. ¿Te gustaría que te ayude a expresar algo especial?';
    }

    if (
      lowerMessage.includes('tienda') ||
      lowerMessage.includes('comprar') ||
      lowerMessage.includes('precio') ||
      lowerMessage.includes('cuesta')
    ) {
      return 'Tenemos varios tributos especiales en nuestra tienda: velas eternas, ramos de flores, mariposas dedicadas, estrellas, videos ceremoniales y más. Los precios van desde $2.99 hasta $9.99. Puedes acceder haciendo clic en el botón "Tienda". ¿Te gustaría ver el catálogo completo?';
    }

    if (lowerMessage.includes('hola') || lowerMessage.includes('hi')) {
      return `Hola, es un honor acompañarte en el memorial de ${memorialName}. Estoy aquí para ayudarte con cualquier cosa que necesites. ¿Cómo puedo servirte?`;
    }

    return `Gracias por compartir. El memorial de ${memorialName} es un espacio lleno de amor y respeto. Puedes dejar velas, flores, mensajes o simplemente tomarte un momento para recordar. Si necesitas algo específico, estoy aquí para ayudarte.`;
  };

  const handleSendMessage = async () => {
    if (!inputMessage.trim() || isLoading) return;

    const userMessage = {
      id: crypto.randomUUID(),
      message: inputMessage,
      is_ai: false,
      created_at: new Date().toISOString(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputMessage('');
    setIsLoading(true);

    try {
      await (supabase as any).from('chat_messages').insert({
        memorial_id: memorialId,
        session_id: sessionId,
        message: inputMessage,
        is_ai: false,
      });

      const aiResponse = await getAIResponse(inputMessage);

      const aiMessage = {
        id: crypto.randomUUID(),
        message: aiResponse,
        is_ai: true,
        created_at: new Date().toISOString(),
      };

      setMessages((prev) => [...prev, aiMessage]);

      await (supabase as any).from('chat_messages').insert({
        memorial_id: memorialId,
        session_id: sessionId,
        message: aiResponse,
        is_ai: true,
      });
    } catch (error) {
      console.error('Error sending message:', error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="fixed bottom-6 right-6 w-14 h-14 bg-gradient-to-br from-blue-400 to-blue-600 hover:from-blue-500 hover:to-blue-700 text-white rounded-full shadow-lg flex items-center justify-center transition-all duration-300 hover:scale-110 z-50"
        >
          <MessageCircle className="w-6 h-6" />
        </button>
      )}

      {isOpen && (
        <div className="fixed bottom-6 right-6 w-96 h-[500px] bg-white rounded-2xl shadow-2xl flex flex-col z-50 border border-gray-200">
          <div className="bg-gradient-to-r from-blue-400 to-blue-600 text-white p-4 rounded-t-2xl flex items-center justify-between">
            <div className="flex items-center gap-2">
              <MessageCircle className="w-5 h-5" />
              <div>
                <h3 className="font-semibold">Asistente de Memorial</h3>
                <p className="text-xs text-blue-100">Aquí para ayudarte</p>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="hover:bg-white/20 p-1 rounded-lg transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-gray-50">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex ${msg.is_ai ? 'justify-start' : 'justify-end'}`}
              >
                <div
                  className={`max-w-[80%] p-3 rounded-2xl ${
                    msg.is_ai
                      ? 'bg-white border border-gray-200 text-gray-800'
                      : 'bg-gradient-to-br from-blue-500 to-blue-600 text-white'
                  } shadow-sm whitespace-pre-wrap`}
                >
                  {msg.message}
                </div>
              </div>
            ))}
            {isLoading && (
              <div className="flex justify-start">
                <div className="bg-white border border-gray-200 p-3 rounded-2xl">
                  <div className="flex space-x-2">
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" />
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce delay-100" />
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce delay-200" />
                  </div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          <div className="p-4 bg-white border-t border-gray-200 rounded-b-2xl">
            <div className="flex gap-2">
              <Input
                value={inputMessage}
                onChange={(e) => setInputMessage(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                placeholder="Escribe tu mensaje..."
                className="flex-1"
                disabled={isLoading}
              />
              <Button
                onClick={handleSendMessage}
                disabled={isLoading || !inputMessage.trim()}
                className="bg-gradient-to-br from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700"
              >
                <Send className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
