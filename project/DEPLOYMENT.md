# 🚀 Guía de Deployment - Memorial Park

## Deployment en Vercel (Recomendado)

### Paso 1: Preparar el Proyecto

El proyecto ya está configurado y listo para deployment. Verifica que tienes:
- ✅ `vercel.json` - Configuración de Vercel
- ✅ `.nvmrc` - Versión de Node (20)
- ✅ `next.config.js` - Optimizado para producción
- ✅ `.env.example` - Template de variables de entorno

### Paso 2: Variables de Entorno en Vercel

Ve a tu proyecto en Vercel → Settings → Environment Variables y agrega:

```env
# Supabase (REQUERIDO)
NEXT_PUBLIC_SUPABASE_URL=https://hkihkkpdaettwxofnfrl.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImhraWhra3BkYWV0dHd4b2ZuZnJsIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjQ4NjAxODUsImV4cCI6MjA4MDQzNjE4NX0.Q9EgJKgpcit_g-x2tU8HJglmrdflLpb0yBPomwMecPs

# App Configuration
NEXT_PUBLIC_APP_URL=https://tu-dominio.vercel.app

# Stripe (Opcional - para pagos reales)
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=tu_stripe_key
STRIPE_SECRET_KEY=tu_stripe_secret
```

**IMPORTANTE**: Asegúrate de marcar las variables como disponibles en:
- ✅ Production
- ✅ Preview
- ✅ Development

### Paso 3: Deploy

#### Opción A: Deploy desde GitHub
1. Conecta tu repositorio de GitHub a Vercel
2. Vercel detectará automáticamente Next.js
3. Click en "Deploy"
4. ¡Listo! Tu app estará en línea en ~2 minutos

#### Opción B: Deploy con Vercel CLI
```bash
# Instalar Vercel CLI
npm install -g vercel

# Login
vercel login

# Deploy
vercel

# Deploy a producción
vercel --prod
```

### Paso 4: Configuración Post-Deploy

#### 4.1 Configurar Dominio Personalizado (Opcional)
1. Ve a Settings → Domains
2. Agrega tu dominio personalizado
3. Configura los DNS records

#### 4.2 Verificar Variables de Entorno
1. Ve a Settings → Environment Variables
2. Verifica que todas estén configuradas
3. Re-deploy si hiciste cambios

#### 4.3 Crear Usuario Admin
1. Regístrate en la app
2. Ve a Supabase Dashboard → SQL Editor
3. Ejecuta:
```sql
UPDATE profiles
SET role = 'admin'
WHERE email = 'tu-email@ejemplo.com';
```

## Deployment en Netlify

### Configuración de Build
```toml
[build]
  command = "npm run build"
  publish = ".next"

[build.environment]
  NODE_VERSION = "20"

[[plugins]]
  package = "@netlify/plugin-nextjs"
```

### Variables de Entorno
Agregar las mismas que en Vercel (ver arriba)

## Deployment en Railway

### Configuración
1. Conecta tu repositorio
2. Selecciona "Next.js"
3. Agrega variables de entorno
4. Deploy automático

## Troubleshooting

### Error: "Module not found"
**Solución**: Verifica que todas las dependencias estén en `package.json`
```bash
npm install
npm run build
```

### Error: "Environment variables not defined"
**Solución**:
1. Verifica que las variables de entorno estén configuradas en Vercel
2. Asegúrate de que empiecen con `NEXT_PUBLIC_` para variables del cliente
3. Re-deploy después de agregar variables

### Error: "Build timeout"
**Solución**:
1. Ve a Vercel Settings → General
2. Aumenta el timeout a 15 minutos
3. O optimiza el build eliminando archivos no usados

### Error: Database connection failed
**Solución**:
1. Verifica que la URL de Supabase sea correcta
2. Verifica que la ANON_KEY sea correcta
3. Asegúrate de que el proyecto de Supabase esté activo

### Warning: "@supabase/realtime-js critical dependency"
**Estado**: ⚠️ WARNING (no error)
**Acción**: Ninguna - esto es normal y no afecta el funcionamiento

### Warning: "Browserslist caniuse-lite is outdated"
**Estado**: ⚠️ WARNING (no error)
**Solución** (opcional):
```bash
npx update-browserslist-db@latest
```

## Checklist Pre-Deploy

- [ ] Variables de entorno configuradas
- [ ] Build local exitoso (`npm run build`)
- [ ] Base de datos Supabase activa
- [ ] Migraciones aplicadas
- [ ] Productos insertados en la tabla `products`
- [ ] `.env` no está en el repo (usar `.env.example`)
- [ ] `node_modules` no está en el repo
- [ ] `.next` no está en el repo

## Performance Tips

### 1. Optimización de Imágenes
Las imágenes ya están configuradas con `unoptimized: true` para compatibilidad.
Para producción real, considera:
- Usar un CDN (Cloudinary, ImageKit)
- Comprimir imágenes antes de subir
- Usar formatos modernos (WebP, AVIF)

### 2. Caching
Vercel cachea automáticamente:
- Assets estáticos (CSS, JS, imágenes)
- Páginas estáticas generadas
- API responses (configurable)

### 3. Edge Functions
Para mejor performance global, considera usar Vercel Edge Functions para:
- API routes
- Middleware
- ISR (Incremental Static Regeneration)

## Monitoreo Post-Deploy

### Vercel Analytics
1. Ve a tu proyecto en Vercel
2. Click en "Analytics"
3. Verás métricas de:
   - Page views
   - Unique visitors
   - Top pages
   - Performance (Web Vitals)

### Supabase Analytics
1. Ve a Supabase Dashboard
2. Click en "Database" → "SQL Editor"
3. Ejecuta queries para ver:
   - Total de visitas
   - Memoriales creados
   - Tributos dejados
   - Compras realizadas

## Scaling

### Cuando crezcas necesitarás:

1. **CDN para assets** (imágenes, videos)
   - Cloudinary
   - ImageKit
   - Cloudflare Images

2. **Caching avanzado**
   - Redis para sesiones
   - Edge caching para API

3. **Database optimization**
   - Connection pooling
   - Read replicas
   - Query optimization

4. **Monitoring**
   - Sentry (errores)
   - LogRocket (sesiones)
   - DataDog (APM)

## Costos Estimados

### Gratis (hasta ~10K visitas/mes)
- Vercel: Hobby plan (gratis)
- Supabase: Free tier (500MB DB, 1GB bandwidth)
- Total: $0/mes

### Pequeño (10K-100K visitas/mes)
- Vercel: Pro plan ($20/mes)
- Supabase: Pro plan ($25/mes)
- Total: $45/mes

### Medio (100K-1M visitas/mes)
- Vercel: Pro plan ($20/mes)
- Supabase: Pro plan ($25/mes) + extras
- CDN: Cloudflare Images ($5-20/mes)
- Total: $50-75/mes

## Soporte

Si tienes problemas con el deployment:

1. Revisa los logs en Vercel:
   - Deployments → [tu deploy] → View Function Logs

2. Verifica Supabase:
   - Dashboard → Settings → API → Verify keys

3. Prueba el build local:
   ```bash
   npm run build
   npm start
   ```

4. Limpia y rebuild:
   ```bash
   rm -rf .next node_modules
   npm install
   npm run build
   ```

---

**¡Tu aplicación Memorial Park está lista para producción!** 🎉

El proyecto está optimizado y configurado para:
- ✅ Zero downtime deploys
- ✅ Automatic HTTPS
- ✅ Edge network (global CDN)
- ✅ Automatic scaling
- ✅ 99.99% uptime SLA

¡Solo necesitas hacer click en "Deploy"! 🚀
