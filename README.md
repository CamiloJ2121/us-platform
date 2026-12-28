# US Platform — Monorepo de E-commerce

Prueba de concepto de arquitectura frontend para una plataforma de comercio electrónico, construida con **Nx, Next.js, React y TypeScript**.

El objetivo es demostrar una arquitectura modular y escalable, con aplicaciones y paquetes compartidos, un Design System centralizado, herramientas de SEO reutilizables, documentación de componentes y automatización de procesos de integración continua.

## Arquitectura

```text
us-platform/
├── apps/
│   ├── us-store/              # Aplicación de e-commerce con Next.js
│   └── us-store-e2e/          # Configuración de pruebas E2E
│
├── packages/
│   ├── design-system/         # Componentes de interfaz compartidos
│   └── seo/                   # Utilidades SEO reutilizables
│
├── .github/
│   └── workflows/
│       └── ci.yml             # Pipeline de integración continua
│
├── nx.json
├── package.json
└── pnpm-workspace.yaml
```

## Decisiones arquitectónicas

### Nx Monorepo

Se utiliza Nx para centralizar la administración de aplicaciones y paquetes dentro de un único repositorio.

Permite:
- Gestionar dependencias entre proyectos.
- Ejecutar tareas de forma independiente.
- Aprovechar el caché de compilación.
- Visualizar las relaciones mediante el grafo de dependencias.
- Facilitar la evolución de múltiples aplicaciones y paquetes compartidos.

### Design System compartido

Se implementa un paquete independiente de componentes React para centralizar elementos de interfaz y evitar duplicación entre aplicaciones.

Incluye:
- Componente Button reutilizable.
- Variantes visuales y tamaños configurables.
- Tipado con TypeScript.
- Estilos encapsulados mediante CSS Modules.
- Pruebas unitarias.
- Documentación y exploración visual con Storybook.

### Versionado independiente

Se configura Nx Release para gestionar el versionado del Design System de manera independiente.

Esto permite evolucionar y publicar paquetes compartidos sin obligar a versionar todas las aplicaciones del monorepo.

### Paquete SEO compartido

Se incorpora un paquete centralizado para reutilizar funcionalidades SEO entre aplicaciones.

Incluye:
- Generación de metadatos.
- URLs canónicas.
- Open Graph y Twitter Cards.
- Directivas de indexación.
- Datos estructurados JSON-LD para productos.
- Datos estructurados JSON-LD para breadcrumbs.

### Aplicación Next.js

La aplicación utiliza App Router y las funcionalidades nativas de Next.js para implementar:
- Páginas de productos.
- Metadatos dinámicos.
- Renderizado del contenido desde el servidor.
- Generación de `robots.txt`.
- Generación de `sitemap.xml`.

## Tecnologías utilizadas

| Área | Tecnologías |
|---|---|
| Monorepo | Nx, pnpm |
| Frontend | Next.js, React, TypeScript |
| Estilos | CSS Modules |
| Design System | Storybook |
| Testing | Vitest, React Testing Library |
| E2E | Playwright (configuración inicial) |
| SEO | Next.js Metadata API, JSON-LD, Schema.org |
| CI/CD | GitHub Actions |
| Versionado | Nx Release |

## Instalación y ejecución

### Requisitos

- Node.js 22.18 o superior.
- pnpm 12.31.0.

### Instalar dependencias

```bash
pnpm install
```

### Ejecutar la aplicación

```bash
pnpm nx dev @org/us-store
```

Abrir [http://localhost:3000](http://localhost:3000).

### Compilar la aplicación

```bash
pnpm nx build @org/us-store
```

### Ejecutar pruebas

```bash
pnpm nx test @org/design-system
pnpm nx test @org/seo
```

### Ejecutar Storybook

```bash
pnpm nx storybook @org/design-system
```

### Visualizar el grafo de dependencias

```bash
pnpm nx graph
```

## Integración continua (CI)

Se incorpora un workflow de GitHub Actions para automatizar validaciones del repositorio.

El pipeline contempla:
- Instalación de dependencias.
- Análisis estático del Design System.
- Verificación de tipos.
- Ejecución de pruebas unitarias.
- Construcción de Storybook.
- Compilación de la aplicación Next.js.

## Alcance de la prueba de concepto

El proyecto se enfoca en demostrar decisiones de arquitectura frontend, modularidad, reutilización y capacidad de evolución.

Los datos de productos y categorías son ilustrativos. No se trata de una plataforma de comercio electrónico lista para producción.

---

**Autor:** Camilo Jaime

**GitHub:** [CamiloJ2121](https://github.com/CamiloJ2121)