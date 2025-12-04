# 🕊️ Memorial Park - Memorial Virtual con IA

Una plataforma hermosa y emotiva para crear memoriales virtuales eternos con inteligencia artificial integrada.

## ✨ Características Principales

### 🎨 Diseño Hermoso
- Colores suaves y delicados (azul cielo, blanco, dorado)
- Animaciones fluidas (velas, mariposas, pétalos cayendo)
- 100% responsive en todos los dispositivos
- Interfaz emotiva y profesional

### 🤖 Inteligencia Artificial
- **Chat Inteligente 24/7**: Asistente virtual que acompaña a cada visitante
- Responde preguntas sobre cómo usar la plataforma
- Puede rezar oraciones cuando se le solicita
- Recuerda el contexto de cada conversación

### 💐 Tributos Virtuales
- **Velas virtuales** con animación de llama parpadeante
- **Flores y ramos** para dejar en el memorial
- **Mensajes de amor** con texto personalizado
- **Fotos y videos** de recuerdos especiales

### 🛒 Tienda Automatizada con IA
- **Velas Eternas** ($4.99) - Permanecen encendidas para siempre
- **Ramos de Rosas** ($2.99) - Duran 30 días
- **Mariposas Dedicadas** ($3.99) - Con nombre personalizado
- **Estrellas** ($7.99) - Dedicadas en el cielo virtual
- **Videos Ceremoniales** ($9.99) - Sube videos especiales
- **Música Personalizada** ($5.99) - Canciones para el memorial
- **Mensajes Destacados** ($3.49) - Aparecen resaltados
- **Lluvia de Pétalos** ($4.49) - Efecto visual hermoso

### 📊 Panel de Administrador
- **Análisis en tiempo real**: Visitas, países, ciudades
- **Estadísticas completas**: Tributos, compras, mensajes
- **Monitoreo del sistema**: Estado de todos los servicios
- **Visitas recientes**: Últimas 10 visitas con ubicación

### 🔒 Seguridad
- **Autenticación con Supabase**: Sistema robusto y seguro
- **Row Level Security (RLS)**: Cada usuario solo ve sus datos
- **Índices optimizados**: Para rendimiento máximo
- **Base de datos escalable**: Lista para millones de usuarios

## 🚀 Tecnologías Utilizadas

- **Frontend**: Next.js 13 (App Router), React, TypeScript
- **Estilos**: Tailwind CSS, shadcn/ui components
- **Backend**: Supabase (PostgreSQL, Auth, Storage)
- **Animaciones**: Framer Motion, CSS animations
- **Iconos**: Lucide React
- **Notificaciones**: Sonner (toast notifications)

## 📁 Estructura del Proyecto

```
memorial-park/
├── app/
│   ├── page.tsx                    # Landing page principal
│   ├── layout.tsx                  # Layout global con Toaster
│   ├── memorial/[slug]/page.tsx    # Página individual de memorial
│   ├── create-memorial/page.tsx    # Formulario para crear memorial
│   ├── store/[memorialId]/page.tsx # Tienda de productos
│   └── admin/page.tsx              # Panel de administrador
├── components/
│   ├── animations/
│   │   ├── candle.tsx             # Vela animada con llama
│   │   ├── butterfly.tsx          # Mariposa volando
│   │   ├── falling-petals.tsx     # Pétalos cayendo
│   │   └── star.tsx               # Estrella pulsante
│   ├── auth/
│   │   └── auth-modal.tsx         # Modal de login/registro
│   ├── chat/
│   │   └── memorial-chat.tsx      # Chat inteligente con IA
│   ├── demo/
│   │   └── demo-tour.tsx          # Tour interactivo de demostración
│   ├── store/
│   │   └── product-card.tsx       # Tarjeta de producto
│   └── ui/                        # Componentes de shadcn/ui
├── hooks/
│   ├── use-auth.ts                # Hook de autenticación
│   └── use-toast.ts               # Hook para toasts
├── lib/
│   └── supabase/
│       ├── client.ts              # Cliente de Supabase
│       └── database.types.ts      # Tipos TypeScript de DB
└── supabase/
    └── migrations/                # Migraciones de base de datos
```

## 🗄️ Base de Datos

### Tablas Principales

1. **profiles**: Perfiles de usuario con roles (user/admin)
2. **memorials**: Memoriales con info completa del fallecido
3. **tributes**: Velas, flores, mensajes dejados por visitantes
4. **products**: Catálogo de productos de la tienda
5. **purchases**: Registro de todas las compras
6. **visits**: Tracking de visitas con geolocalización
7. **chat_messages**: Historial de conversaciones con IA

### Productos Precargados

La base de datos viene con 8 productos listos para vender:
- Vela Eterna
- Ramo de Rosas
- Mariposa Dedicada
- Video Ceremonia
- Estrella Dedicada
- Música Personalizada
- Mensaje Destacado
- Lluvia de Pétalos

## 🎯 Flujo de Usuario

### Para Visitantes:
1. Entra a la landing page con animaciones hermosas
2. Ve el demo tour interactivo (opcional)
3. Navega a un memorial público
4. Deja tributos gratis (velas, flores, mensajes)
5. Compra tributos premium en la tienda
6. Chatea con el asistente IA para ayuda

### Para Creadores:
1. Se registra en la plataforma
2. Crea un memorial con fotos y biografía
3. Comparte el enlace con familiares
4. Recibe notificaciones de nuevos tributos
5. Ve estadísticas en el panel

### Para Administradores:
1. Accede al panel de admin
2. Ve todas las métricas en tiempo real
3. Monitorea visitas por país y ciudad
4. Revisa compras y tributos
5. Supervisa el estado del sistema

## 🔐 Configuración de Variables de Entorno

Crea un archivo `.env.local` con:

```env
NEXT_PUBLIC_SUPABASE_URL=tu_url_de_supabase
NEXT_PUBLIC_SUPABASE_ANON_KEY=tu_clave_anonima
```

## 🚀 Comandos para Desarrollo

```bash
# Instalar dependencias
npm install

# Modo desarrollo
npm run dev

# Build para producción
npm run build

# Iniciar servidor de producción
npm start

# Verificar tipos TypeScript
npm run typecheck
```

## 🎨 Características de Diseño

### Paleta de Colores
- **Principal**: Azul cielo (#60A5FA) a Azul (#3B82F6)
- **Secundario**: Blanco puro (#FFFFFF)
- **Acentos**: Dorado suave (#FFD700), Rosa (#FFB6C1)
- **Velas**: Ámbar (#FFC107) para normales, Dorado (#FFD700) para eternas

### Animaciones
- Velas con llama parpadeante
- Mariposas volando suavemente
- Pétalos cayendo del cielo
- Estrellas pulsantes
- Transiciones suaves en todos los elementos

### Tipografía
- Fuente: Inter (Google Fonts)
- Títulos: Bold, gradientes de color
- Cuerpo: Regular, espaciado cómodo
- Botones: Semibold, tamaño apropiado

## 📱 Responsive Design

- **Mobile**: Diseño adaptado para pantallas pequeñas
- **Tablet**: Grids ajustados y espaciado óptimo
- **Desktop**: Aprovecha el espacio con layouts amplios
- **4K**: Contenido centrado con máx. ancho

## 🔒 Seguridad Implementada

1. **Row Level Security**: Cada tabla tiene políticas restrictivas
2. **Autenticación**: JWT tokens con Supabase Auth
3. **Validación**: Client-side y server-side
4. **SQL Injection**: Protegido con queries parametrizadas
5. **XSS**: Escapado automático de HTML

## 🌟 Características Únicas

- **Chat IA contextual**: Entiende el contexto del memorial
- **Compra instantánea**: Productos se agregan automáticamente
- **Tributos eternos**: Opción de permanencia infinita
- **Tracking detallado**: IP, país, ciudad, user agent
- **Demo interactivo**: Tour guiado sin necesidad de registrarse

## 📈 Escalabilidad

- Base de datos optimizada con índices
- Queries eficientes con paginación
- Imágenes optimizadas con Next.js Image
- CDN ready para assets estáticos
- Prepared para millions de usuarios

## 🎯 Próximas Mejoras Sugeridas

1. **Integración de pagos reales** con Stripe/PayPal
2. **Subida de fotos/videos** con Supabase Storage
3. **Notificaciones por email** cuando alguien deja tributos
4. **Compartir en redes sociales** con Open Graph
5. **Modo oscuro** para horarios nocturnos
6. **Multiidioma** (español, inglés, portugués)
7. **App móvil** con React Native
8. **Exportar memorial a PDF** para imprimir

## 📞 Soporte

Este proyecto está listo para producción y puede desplegarse en:
- **Vercel** (recomendado para Next.js)
- **Netlify**
- **AWS Amplify**
- **Railway**

---

**Hecho con ❤️ y mucho respeto por los seres queridos que ya no están con nosotros.**
