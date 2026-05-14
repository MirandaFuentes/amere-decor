# Amaré Decor - Sistema de Gestión de Eventos

Sistema completo para la gestión de eventos de decoración, inventario, clientes y finanzas.

## Características

- 🎊 **Gestión de Eventos**: Control completo de eventos con clientes, presupuestos y estados
- 👥 **Gestión de Clientes**: Base de datos de clientes con historial de eventos
- 📦 **Inventario**: Control de productos del inventario con categorías y stock
- 💰 **Finanzas**: Registro de ingresos y gastos con reportes automáticos
- 📊 **Dashboard**: Métricas en tiempo real y alertas inteligentes
- 🔐 **Autenticación**: Sistema seguro con roles (Admin/Editor)

## Tech Stack

- **Frontend**: Next.js 16 (App Router), React 19, TypeScript
- **Styling**: Tailwind CSS v4
- **Backend**: Supabase (Database + Auth)
- **Deployment**: Vercel
- **State Management**: React Context + Supabase Realtime

## Empezando

### 1. Clonar el Repositorio

```bash
git clone <your-repo-url>
cd amere-decor
```

### 2. Configurar Supabase

Sigue la guía completa en [SUPABASE_SETUP.md](./SUPABASE_SETUP.md):

1. Crea un proyecto en https://supabase.com
2. Ejecuta el schema SQL en `supabase-schema.sql`
3. Crea el primer usuario admin
4. Copia las credenciales

### 3. Configurar Variables de Entorno

Crea un archivo `.env.local`:

```bash
NEXT_PUBLIC_SUPABASE_URL=tu-project-url
NEXT_PUBLIC_SUPABASE_ANON_KEY=tu-anon-key
SUPABASE_SERVICE_ROLE_KEY=tu-service-role-key
```

### 4. Instalar Dependencias

```bash
npm install
```

### 5. Ejecutar en Desarrollo

```bash
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000) en tu navegador.

## Scripts Disponibles

```bash
npm run dev          # Servidor de desarrollo
npm run build        # Build de producción
npm start           # Servidor de producción
npm run lint        # Ejecutar ESLint
```

## Deployment

### Deploy en Vercel (Recomendado)

Sigue la guía completa en [VERCEL_SETUP.md](./VERCEL_SETUP.md):

1. Conecta tu repositorio a Vercel
2. Configura las variables de entorno
3. Deploy automático en cada push

**Demo URL**: [Tu URL de Vercel aquí]

## Estructura del Proyecto

```
amere-decor/
├── app/                    # App Router de Next.js
│   ├── clientes/          # Gestión de clientes
│   ├── eventos/           # Gestión de eventos
│   ├── inventario/        # Gestión de inventario
│   ├── finanzas/          # Control financiero
│   └── reportes/          # Reportes y métricas
├── components/            # Componentes reutilizables
│   ├── dashboard/        # Componentes del dashboard
│   ├── shared/           # Componentes compartidos
│   └── [feature]/        # Componentes específicos
├── lib/                   # Utilidades y configuración
│   ├── context/          # React Context providers
│   ├── supabase/         # Cliente de Supabase
│   └── utils/            # Funciones helper
├── types/                 # Definiciones de TypeScript
└── public/               # Archivos estáticos
```

## Configuración

### Usuarios por Defecto

El sistema usa autenticación de Supabase. Crea usuarios desde el dashboard:

- **Admin**: Acceso completo a todas las funcionalidades
- **Editor**: Acceso limitado (puede crear y editar, no eliminar)

### Categorías de Productos

- Mesas
- Sillas
- Decoración
- Iluminación
- Textiles
- Otros

### Tipos de Eventos

- Boda
- Cumpleaños
- Corporativo
- Aniversario
- Otros

## Desarrollo

### Agregar Nueva Funcionalidad

1. Crea los componentes en `components/`
2. Añade las rutas en `app/`
3. Actualiza los tipos en `types/`
4. Agrega las operaciones CRUD en `lib/supabase/crud.ts`

### Base de Datos

El schema se encuentra en `supabase-schema.sql`. Para modificar:

1. Actualiza el archivo SQL
2. Ejecuta los cambios en Supabase SQL Editor
3. Actualiza los tipos en `types/supabase.ts`

## Documentación Adicional

- [SUPABASE_SETUP.md](./SUPABASE_SETUP.md) - Guía de configuración de Supabase
- [VERCEL_SETUP.md](./VERCEL_SETUP.md) - Guía de deployment en Vercel
- [CLAUDE.md](./CLAUDE.md) - Guía para desarrolladores

## Contribuir

1. Fork el proyecto
2. Crea una rama para tu feature (`git checkout -b feature/NuevaFuncionalidad`)
3. Commit tus cambios (`git commit -m 'Add some NuevaFuncionalidad'`)
4. Push a la rama (`git push origin feature/NuevaFuncionalidad`)
5. Abre un Pull Request

## Soporte

Para problemas o preguntas:

- Email: amare.2520mp@gmail.com
- Issues: GitHub Issues

## Licencia

© 2024 Amaré Decor. Todos los derechos reservados.