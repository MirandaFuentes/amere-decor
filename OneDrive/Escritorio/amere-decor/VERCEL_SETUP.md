# Guía de Deployment en Vercel para Amaré Decor

## Requisitos Previos

1. Tener una cuenta en Vercel (https://vercel.com)
2. Haber completado la configuración de Supabase
3. Tener el código en un repositorio de Git (GitHub, GitLab, or Bitbucket)

## Paso 1: Preparar el Repositorio

1. Sube tu código a GitHub (si aún no lo has hecho):
```bash
git add .
git commit -m "Ready for Vercel deployment with Supabase"
git push origin main
```

## Paso 2: Importar Proyecto en Vercel

1. Ve a https://vercel.com/new
2. Importa tu repositorio de GitHub
3. Vercel detectará automáticamente que es un proyecto Next.js
4. Haz clic en "Continue"

## Paso 3: Configurar Variables de Entorno

En la pantalla de configuración del proyecto, añade las siguientes variables de entorno:

1. **NEXT_PUBLIC_SUPABASE_URL**
   - Valor: Tu URL de Supabase (ej: `https://xxxxx.supabase.co`)
   - Obtenida de: Supabase Dashboard > Settings > API

2. **NEXT_PUBLIC_SUPABASE_ANON_KEY**
   - Valor: Tu anon key de Supabase
   - Obtenida de: Supabase Dashboard > Settings > API

3. **SUPABASE_SERVICE_ROLE_KEY**
   - Valor: Tu service role key de Supabase
   - Obtenida de: Supabase Dashboard > Settings > API
   - **IMPORTANTE**: Mantén esta clave secreta

## Paso 4: Configurar Build Settings

Vercel detectará automáticamente la configuración, pero verifica que sea:

- **Framework Preset**: Next.js
- **Build Command**: `npm run build` (o `next build`)
- **Output Directory**: `.next`
- **Install Command**: `npm install` (o `pnpm install` / `yarn install`)

## Paso 5: Deploy

1. Haz clic en "Deploy"
2. Espera a que termine el proceso de build (2-3 minutos)
3. Vercel te dará una URL temporal como: `https://amere-decor.vercel.app`

## Paso 6: Configurar Dominio Personalizado (Opcional)

1. En tu dashboard de Vercel, ve a **Settings** > **Domains**
2. Añade tu dominio personalizado
3. Configura los DNS según las instrucciones de Vercel

## Paso 7: Verificar el Deployment

1. Visita tu URL de Vercel
2. Prueba iniciar sesión con tu usuario de Supabase
3. Verifica que todas las funcionalidades funcionen:
   - Dashboard
   - Clientes
   - Eventos
   - Inventario
   - Finanzas
   - Reportes

## Configuración Avanzada

### Auto-Deploy

Vercel hace deploy automático cada vez que haces push a tu rama principal. Para configurar esto:

1. Ve a **Settings** > **Git**
2. Configura la rama de producción (usualmente `main` o `master`)
3. Activa "Auto-Deploy"

### Ambientes (Staging/Production)

Puedes configurar múltiples ambientes:

1. **Preview Deployments**: Se crean automáticamente para cada PR
2. **Production**: Tu rama principal
3. **Branches específicos**: Puedes hacer deploy de otras ramas

### Monitoreo

Vercel proporciona:

- **Analytics**: Visitas, rendimiento, etc.
- **Logs**: Logs de build y runtime
- **Deployments**: Historial de deployments
- **Alerts**: Notificaciones de errores

## Solución de Problemas

### Error: "Invalid environment variables"

- Verifica que todas las variables estén configuradas correctamente
- Asegúrate de que los nombres sean exactamente iguales
- Revisa que no haya espacios extras

### Error: "Build failed"

- Verifica los logs de build en Vercel
- Asegúrate de que todas las dependencias estén instaladas
- Revisa que no haya errores de TypeScript

### Error: "Database connection failed"

- Verifica las credenciales de Supabase
- Asegúrate de que el proyecto de Supabase esté activo
- Revisa las políticas RLS en Supabase

### Error: "Authentication failed"

- Verifica que el usuario exista en Supabase Auth
- Revisa que las políticas de autenticación estén correctas
- Limpia el cache del navegador

## URLs Útiles

- **Vercel Dashboard**: https://vercel.com/dashboard
- **Supabase Dashboard**: https://supabase.com/dashboard
- **Vercel Docs**: https://vercel.com/docs
- **Next.js Deployment**: https://nextjs.org/docs/deployment

## Costos

### Vercel (Hobby Plan - Free)
- 100GB bandwidth/mes
- Unlimited deployments
- Automatic HTTPS
- 100 functions invocations/day
- 6,000 minutes of execution time/month

### Supabase (Free Tier)
- 500MB database storage
- 1GB file storage
- 50,000 API requests/month
- 2 concurrent users

**Recomendación**: Empieza con los planes free y actualiza según crecimiento.