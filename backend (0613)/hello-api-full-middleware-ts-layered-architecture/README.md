# Hello API — arquitectura por capas

Este ejemplo Express implementa un CRUD de usuarios con controlador, servicio y repositorio, y rutas para restaurantes y menús. Los datos se mantienen en memoria y se pierden al reiniciar; no se necesita MongoDB.

Las rutas están bajo `/api/v1/users` y `/api/v1/restaurants`. Las de restaurantes requieren la cabecera `x-api-key: daw2`. Las operaciones POST y PUT aceptan JSON con `name`; al crear un restaurante también se puede enviar `menus` como una lista de IDs numéricos. `GET /api/v1/restaurants/:ID/menus` devuelve los menús asociados.

## 🌟 Características

- **Express ⚡:** Framework minimalista y flexible para construir APIs y aplicaciones web.
- **TypeScript ⚛:** Tipado estático que mejora la calidad y escalabilidad del código.
- **CRUD de ejemplo:** Un ejemplo práctico de CRUD implementado usando el patrón de repositorio y una arquitectura de controlador–servicio, demostrando un código limpio y modular.

## 🔧 Tecnologías utilizadas

- **Node.js:** Plataforma para ejecutar JavaScript en el servidor.
- **Express:** Framework para construir APIs REST.
- **TypeScript:** Superconjunto de JavaScript que añade tipado estático.
- **Jest y Supertest:** Pruebas de la API.

## 🚀 Configuración inicial

### 1. Configurar las variables de entorno

Copia el archivo `.env.example` a `.env` para `pnpm dev` o `pnpm start:local`. La aplicación solo utiliza `PORT` (por defecto, 3000):

```bash
cp .env.example .env
```

### 2. Instalar dependencias

Instala las dependencias del proyecto con **pnpm**:

```bash
pnpm install
```

Ejecuta `pnpm dev` para desarrollo, o `pnpm build` seguido de `pnpm start` para ejecutar JavaScript compilado. Usa `pnpm start:local` para cargar `.env` con el código compilado. Ejecuta las pruebas con `pnpm test`.

## 📜 Comandos npm

- **pnpm dev :** Inicia el servidor en modo desarrollo utilizando _tsx_ para ejecutar TypeScript sin necesidad de compilación previa.

```bash
tsx watch --env-file=.env ./src/server.ts
```

- **pnpm lint :** Ejecuta ESLint en el directorio `src` para detectar problemas de estilo y errores de código.

```bash
eslint src
```

- **pnpm lint:fix :** Ejecuta ESLint y corrige automáticamente los problemas que se puedan solucionar.

```bash
eslint src --fix
```

- **pnpm format :** Formatea el código en el directorio `src` usando Prettier para mantener un estilo consistente.

```bash
prettier --write src
```

## 🔧 Herramientas adicionales

### EditorConfig

El proyecto incluye un archivo `.editorconfig` para asegurar un estilo de codificación consistente.

Instala la extensión EditorConfig en VS Code para que se apliquen automáticamente las reglas definidas en el archivo.

### Prettier

Configura Prettier como formateador por defecto en VS Code y habilita el formateo al guardar.

### ESLint

Detecta problemas de estilo y errores de código.

### Conventional Commits

Instala la extensión Conventional Commits para ayudar a escribir mensajes de commit siguiendo las convenciones establecidas.

## 📢 Extensiones recomendadas para VS Code

Este proyecto incluye un archivo de configuración en la ubicación `.vscode/extensions.json` que define extensiones recomendadas para mantener un entorno de desarrollo consistente.

## ⚙️ Configuraciones del Editor (VS Code)

Este proyecto incluye un archivo de configuración en la ubicación `.vscode/settings.json` que define ajustes recomendados para mejorar la experiencia de desarrollo.

## 🚀 Arquitectura del Proyecto

El código de ejemplo implementa un CRUD utilizando una arquitectura en tres capas:

- **Controlador:**
  Maneja las solicitudes HTTP y delega la lógica de negocio a los servicios.

- **Servicio:**
  Contiene la lógica de negocio, validaciones y transformaciones. Utiliza el patrón de repositorio para interactuar con la base de datos.

- **Repositorio:**
  Gestiona el acceso a la colección de usuarios en memoria.

Esta estructura permite un código modular, escalable y de fácil mantenimiento.

## 🔄 Flujo de Git

Para mantener un flujo de trabajo limpio:

1. No hagas push directamente a la rama main.
2. La rama main debe estar protegida para evitar cambios directos.
3. Crea una rama para cada nueva funcionalidad o corrección.
4. Asegúrate de que el nombre de la rama sea descriptivo y siga las convenciones establecidas.
5. Realiza Pull Requests (PRs) para integrar tus cambios después de que hayan sido revisados.
