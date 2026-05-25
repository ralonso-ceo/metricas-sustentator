# Métricas Sustentator

Sitio web para **metricas.sustentator.com**, construido con Next.js y desplegado en Vercel.

## Stack

- [Next.js 16](https://nextjs.org/) (App Router, TypeScript)
- [Tailwind CSS 4](https://tailwindcss.com/)
- [PostgreSQL](https://www.postgresql.org/)
- [Prisma 7](https://www.prisma.io/)

## Desarrollo local

1. Instalar dependencias:

```bash
npm install
```

2. Copiar variables de entorno:

```bash
cp .env.example .env
```

3. Configurar `DATABASE_URL` en `.env` con tu cadena de conexión PostgreSQL.

4. Aplicar migraciones:

```bash
npx prisma migrate dev
```

5. Iniciar el servidor de desarrollo:

```bash
npm run dev
```

Abrir [http://localhost:3000](http://localhost:3000).

## Despliegue en Vercel

1. Importar el repositorio en [Vercel](https://vercel.com/new).
2. Agregar la variable de entorno `DATABASE_URL`.
3. Configurar el dominio personalizado `metricas.sustentator.com`.
4. Desplegar.

El script `build` ejecuta `prisma generate` antes de compilar Next.js.

## Scripts

| Comando | Descripción |
|---------|-------------|
| `npm run dev` | Servidor de desarrollo |
| `npm run build` | Genera Prisma Client y compila producción |
| `npm run start` | Servidor de producción |
| `npm run lint` | ESLint |
