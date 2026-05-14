# Guía de Configuración de Supabase para Amaré Decor

## Paso 1: Crear Proyecto en Supabase

1. Ve a https://supabase.com y crea una cuenta o inicia sesión
2. Haz clic en "New Project" 
3. Configura tu proyecto:
   - **Organization**: Elige una organización o crea una nueva
   - **Name**: `amere-decor` (o el nombre que prefieras)
   - **Database Password**: Elige una contraseña segura (guárdala, la necesitarás)
   - **Region**: Elige la región más cercana a tus usuarios (ej: South America East)
4. Espera a que se cree el proyecto (puede tomar 2-3 minutos)

## Paso 2: Obtener Credenciales

1. En tu dashboard de Supabase, ve a **Settings** > **API**
2. Copia las siguientes credenciales:
   - **Project URL** (se verá como: `https://xxxxx.supabase.co`)
   - **anon public** key (la clave pública)
   - **service_role** key (solo para server-side, mantenla secreta)

## Paso 3: Configurar Variables de Entorno

1. Crea un archivo `.env.local` en la raíz del proyecto:
```bash
NEXT_PUBLIC_SUPABASE_URL=tu-project-url
NEXT_PUBLIC_SUPABASE_ANON_KEY=tu-anon-key
SUPABASE_SERVICE_ROLE_KEY=tu-service-role-key
```

2. Reemplaza los valores con las credenciales que copiaste en el Paso 2

## Paso 4: Ejecutar Schema de Base de Datos

1. En tu dashboard de Supabase, ve a **SQL Editor**
2. Crea un "New query"
3. Copia y pega el contenido del archivo `supabase-schema.sql`
4. Haz clic en **Run** para ejecutar el script
5. Verifica que no haya errores en la consola

## Paso 5: Crear Usuario Admin Inicial

1. Ve a **Authentication** > **Users** en tu dashboard de Supabase
2. Haz clic en **Add user** > **Create new user**
3. Crea el usuario admin:
   - **Email**: `amare.2520mp@gmail.com`
   - **Password**: Elige una contraseña segura
   - **Auto Confirm User**: Marca esta opción
4. Haz clic en **Create user**

## Paso 6: Asignar Rol de Admin

1. En el SQL Editor, ejecuta este query para dar rol de admin al usuario:
```sql
UPDATE public.users 
SET role = 'admin' 
WHERE email = 'amare.2520mp@gmail.com';
```

## Paso 7: Verificar Configuración

1. Verifica que las tablas se hayan creado en **Table Editor**
2. Deberías ver: users, clients, products, events, event_items, income, expenses
3. Verifica que el usuario admin tenga rol de admin en la tabla `users`

## Paso 8: Probar la Conexión

1. Inicia el servidor de desarrollo:
```bash
npm run dev
```

2. Ve a http://localhost:3000/login
3. Intenta iniciar sesión con el email del admin
4. Si funciona correctamente, la configuración está completa

## Notas Importantes

- **Security Keys**: Nunca compartas tu `service_role_key` públicamente
- **RLS**: Las políticas de seguridad (RLS) están configuradas para permitir acceso a todos los usuarios autenticados
- **Backup**: Supabase hace backups automáticos, pero puedes crear snapshots manuales desde el dashboard
- **Logs**: Puedes monitorear la actividad en **Logs** > **Database** en el dashboard

## Solución de Problemas

### Error: "Invalid API Key"
- Verifica que las variables de entorno estén correctamente configuradas
- Asegúrate de que el archivo `.env.local` esté en la raíz del proyecto

### Error: "Relation does not exist"
- Verifica que hayas ejecutado el schema SQL correctamente
- Revisa el SQL Editor para ver si hay errores en la ejecución

### Error: "Permission denied"
- Verifica que las políticas RLS se hayan creado correctamente
- Revisa que el usuario esté autenticado correctamente

## Recursos Útiles

- [Documentación de Supabase](https://supabase.com/docs)
- [Supabase Dashboard](https://supabase.com/dashboard)
- [Guía de Next.js con Supabase](https://supabase.com/docs/guides/getting-started/nextjs)