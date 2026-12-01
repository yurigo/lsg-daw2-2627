# API de incidencias desde un template

**Actividad autónoma individual · 2.º DAW · 90 minutos**

## 1. Objetivo de la actividad

Crea tu propio repositorio en GitHub a partir del template de clase y construye una API de incidencias del aula.

Tú escribirás el servidor, los tipos, las rutas y las distintas capas de la aplicación.

El objetivo es entender qué aporta el template y cómo se conectan **Express, TypeScript y la arquitectura por capas**.

Al terminar, debes poder listar, consultar y crear incidencias mediante HTTP.

---

## 2. Crea tu repositorio y conoce el template

**Template de partida:** `template-node-ts-api-mongo`

1. Pulsa **Use this template** y después **Create a new repository**.
2. Crea el repositorio en tu cuenta con el nombre `daw2-api-incidencias-TUNOMBRE`.
3. Clona TU repositorio y ábrelo en el editor. Comprueba con `git remote -v` que `origin` apunta a tu cuenta.
4. Crea la rama `feat/incidents` e instala las dependencias con `pnpm install`.
5. Copia `.env.example` a `.env`. Para esta práctica solo utilizarás `PORT`; guarda las incidencias en un array en memoria.

**Comandos iniciales:**

```bash
git switch -c feat/incidents
pnpm install
```

Revisa los siguientes archivos y carpetas:

- `README.md`
- `package.json`
- `tsconfig.json`
- `src/routes/README.md`
- `src/controllers/README.md`
- `src/services/README.md`
- `src/repositories/README.md`
- `src/interfaces/README.md`

Localiza qué ejecutan `pnpm dev` y `pnpm build`, qué impide `noImplicitAny` y dónde se emite el JavaScript compilado.

Cambia el nombre del proyecto en `package.json` y escribe en el README una explicación propia del propósito de esas cinco carpetas.

**Importante:** conserva la configuración y las dependencias del template. Crea tu aplicación dentro de su estructura.

El template proporciona configuración y carpetas documentadas. La aplicación la construirás tú. Puedes consultar los ejemplos de backend y las sesiones 05 a 10 como referencia durante el trabajo.

**Material de consulta:**

- Ejemplos de backend de DAW2.
- Ejemplos de clase correspondientes exclusivamente a las sesiones 05 a 10.

---

## 3. Distribución de los 90 minutos

- **0-15 min. GitHub y exploración del template.** Resultado: repositorio propio, rama y lectura de la configuración.
- **15-30 min. Express y modelo TypeScript.** Resultado: `/health` responde y el modelo está tipado.
- **30-45 min. Listado y consulta por capas.** Resultado: los dos GET recorren las capas.
- **45-65 min. Alta y regla de negocio.** Resultado: POST crea y rechaza títulos duplicados.
- **65-80 min. Validaciones y comprobación.** Resultado: respuestas 200, 201, 400, 404 y 409.
- **80-90 min. Compilación y entrega.** Resultado: README, evidencias, commits y push.

---

## 4. Arranca Express y define tus tipos

### 4.1. Configuración de Express

Crea `src/app.ts` para configurar Express y exportar la aplicación.

Debe cumplir los siguientes requisitos:

- Activar `express.json()`.
- Registrar `GET /health` con respuesta HTTP 200 y el siguiente JSON:

```json
{
  "status": "ok"
}
```

- Montar las rutas de incidencias.
- Colocar al final el middleware de errores.

### 4.2. Arranque del servidor

Crea `src/server.ts` para importar la aplicación y arrancar la escucha en el puerto indicado en `PORT`.

`pnpm dev` apunta a este archivo, por lo que el comando solo podrá arrancar cuando lo hayas creado.

**Requisitos del entorno:**

- Node.js 22 o superior.
- pnpm.

### 4.3. Comprueba la configuración de módulos

`package.json` declara `"type": "module"`.

Para que el JavaScript compilado sea compatible, ajusta estas dos opciones de `compilerOptions` en `tsconfig.json`. Conserva el resto de las opciones del template.

```json
{
  "module": "NodeNext",
  "moduleResolution": "NodeNext"
}
```

Escribe los imports relativos con terminación `.js`, aunque el archivo fuente sea `.ts`.

Por ejemplo, desde `server.ts` puedes importar la aplicación así:

```typescript
import app from "./app.js";
```

Los imports de paquetes, como `"express"`, no llevan esa terminación.

---

## 5. Modelo de incidencia

En `src/interfaces/incident.interface.ts` define:

- Una interfaz `IIncident`.
- Un tipo `Priority`.
- Un tipo para el alta que contenga únicamente `title` y `priority`. Puedes derivarlo mediante `Pick` u `Omit`.

**Recuerda:** tipar una petición no sustituye validar sus valores al recibirla.

**Campos del modelo:**

- **id:** `number`. Entero positivo generado por el servidor.
- **title:** `string`. Texto no vacío después de aplicar `trim()`.
- **priority:** `'low' | 'high'`. Unión de literales; ambos valores son válidos.
- **resolved:** `boolean`. `false` en cada alta; reservado para la ampliación.

### Datos iniciales

Inicializa un array tipado con dos incidencias dentro del repositorio:

- **Incidencia 1:** id `1`, title `Proyector sin señal`, priority `high`, resolved `false`.
- **Incidencia 2:** id `2`, title `Ratón sustituido`, priority `low`, resolved `true`.

Utiliza un contador para generar los identificadores de las siguientes altas.

**Importante:** los datos se restablecen al reiniciar el proceso.

---

## 6. Crea los archivos de cada capa

Dentro de `src`, crea los siguientes archivos:

- **`routes/incident.routes.ts`:** Router que asocia método y URL con el controlador.
- **`controllers/incident.controller.ts`:** Entrada HTTP, validación y respuesta.
- **`services/incident.service.ts`:** Reglas de negocio y comprobación de existencia.
- **`repositories/incident.repository.ts`:** Lectura y modificación del array tipado.

### Requisitos de implementación

- Tipa los parámetros y retornos de tus funciones o métodos.
- Utiliza los tipos de Express en los controladores.
- No añadas `any` explícitos.
- No desactives las comprobaciones del template para silenciar errores.

---

## 7. Implementa tres endpoints por capas

Monta el router de incidencias bajo:

`/api/v1/incidents`

Utiliza clases o funciones de forma consistente.

En cada operación debes seguir este recorrido:

**Ruta → Controlador → Servicio → Repositorio**

Empieza por implementar el GET del listado y compruébalo antes de avanzar.

### Endpoints requeridos

- **GET `/api/v1/incidents`:** HTTP 200 y `{"data":[...]}` con todas las incidencias.
- **GET `/api/v1/incidents/:id`:** HTTP 200 y `{"data":{...}}` con la incidencia solicitada.
- **POST `/api/v1/incidents`:** HTTP 201 y `{"data":{...}}` con la incidencia creada.

### 7.1. Consulta por identificador

El controlador recibe un parámetro de ruta y debe convertirlo al tipo numérico del modelo.

Requisitos:

- Rechaza con HTTP 400 un ID que no represente un entero positivo.
- Si el ID es válido pero no existe, el servicio debe producir un error HTTP 404.
- El repositorio devuelve la incidencia encontrada o `null`.
- El servicio decide qué significa ese resultado para la operación.
- El controlador construye la respuesta HTTP sin acceder directamente al array.

### 7.2. Alta y validación de la entrada

**Petición:**

```http
POST /api/v1/incidents
Content-Type: application/json
```

```json
{
  "title": "Teclado del puesto 7",
  "priority": "high"
}
```

El body debe cumplir las siguientes condiciones:

- Ser un objeto JSON.
- `title` debe ser de tipo `string`.
- `priority` debe ser igual a `low` o `high`.
- El título no puede quedar vacío después de aplicar `trim()`.

Si faltan campos o los valores no son válidos, responde con HTTP 400.

Construye la entrada al servicio utilizando únicamente `title` y `priority`.

El servidor debe encargarse de:

- Generar el `id`.
- Fijar `resolved` en `false`.
- Ignorar los campos adicionales del body para evitar que el cliente imponga esos valores.

La respuesta debe devolver en `data` los cuatro campos de la incidencia creada.

### 7.3. Regla de negocio: títulos duplicados

No pueden existir dos incidencias con el mismo título.

Para comprobarlo:

- Elimina los espacios de los extremos.
- Compara sin distinguir mayúsculas y minúsculas.

Por ejemplo, el siguiente título debe entrar en conflicto con `"Teclado del puesto 7"`:

```text
"  TECLADO DEL PUESTO 7  "
```

El repositorio ofrece la búsqueda por título. El servicio utiliza su resultado para:

- Aceptar el alta si no existe otra incidencia con ese título.
- Producir un error HTTP 409 si ya existe.

**Importante:** cuando rechaces el alta no debes modificar el array. Esta decisión debe estar en el servicio.

---

## 8. Tratamiento de errores

Implementa una clase de error con mensaje y estado HTTP y un middleware de errores, siguiendo lo trabajado en la sesión 10.

Requisitos:

- Los controladores pasan los errores mediante `next(error)`.
- El middleware responde con el siguiente formato:

```json
{
  "error": "Mensaje descriptivo"
}
```

- Indica siempre el estado HTTP esperado para los errores 400, 404 y 409.

**Códigos HTTP:**

- **400:** Petición incorrecta o datos de entrada no válidos.
- **404:** Incidencia no encontrada.
- **409:** Conflicto: ya existe una incidencia con ese título.

**Recuerda:** en esta práctica el repositorio trabaja en memoria y puede ser síncrono.

`Request` y `Response` pertenecen al controlador. El repositorio y el servicio trabajan con tipos de tu dominio.

---

## 9. Comprueba el resultado

Reinicia el servidor cuando acabes de editar y realiza las siguientes peticiones sin cambiar el código entre ellas.

El modo watch puede reiniciar el proceso y restablecer los datos.

Puedes utilizar:

- Postman.
- Thunder Client.
- El fichero opcional `comprobar-api.http` con la extensión REST Client.

### Pruebas obligatorias

1. **Arranque:** `GET /health` devuelve `{"status":"ok"}`. HTTP 200.
2. **Lectura:** GET del listado y GET por el ID 1. HTTP 200.
3. **ID ausente:** GET por el ID 9999. HTTP 404.
4. **ID incorrecto:** GET por el ID `abc`. HTTP 400.
5. **Alta:** POST con título `Teclado del puesto 7` y prioridad `high`. HTTP 201.
6. **Duplicado:** repite el alta con espacios y título en mayúsculas. HTTP 409.
7. **Título vacío:** POST con `title` igual a tres espacios y `priority` `low`. HTTP 400.
8. **Prioridad inválida:** POST con título válido y `priority` `urgent`. HTTP 400.

### Comprobaciones adicionales

Comprueba también que:

- `id` es numérico y nuevo.
- El título se guarda sin espacios en los extremos.
- `resolved` empieza en `false`.
- Las altas rechazadas no aumentan el número de incidencias del listado.

### Compilación y ejecución final

Ejecuta:

```bash
pnpm build
```

Después, verifica la versión compilada con:

```bash
pnpm start:local
```

**Importante:** detén antes el servidor de desarrollo.

---

## 10. GitHub y README: entrega de la actividad

### 10.1. Commits y subida del repositorio

Haz al menos tres commits con cambios reales que reflejen tu progreso:

1. Exploración del template y arranque.
2. Lectura por capas.
3. Alta con validaciones.

Sube la rama mediante:

```bash
git push -u origin feat/incidents
```

Entrega la URL de esa rama y comprueba que la persona que evalúa tiene acceso al repositorio.

### 10.2. Contenido obligatorio del README

En tu `README.md` incluye:

- El enlace al template original.
- Los comandos de instalación y ejecución.
- La función de las cinco carpetas revisadas.
- Los resultados de las pruebas, indicando los estados HTTP y ejemplos JSON.
- Una explicación breve del recorrido de una petición POST.
- Una explicación de qué capa cambiarías al sustituir el array en memoria por MongoDB.

### 10.3. Comprobación antes de entregar

Antes de subir el trabajo, comprueba:

```bash
git status
```

Asegúrate de que no incluyes:

- `.env`
- `node_modules`
- `dist`

Si falta alguna parte de la actividad, explica exactamente qué funciona y dónde te has bloqueado.

---

## 11. Criterios de valoración

- **1 punto:** Repositorio creado desde el template y configuración comprendida.
- **2 puntos:** Interfaz, unión de literales, tipos de entrada y funciones tipadas.
- **3 puntos:** Separación de capas y acceso al array solo desde el repositorio.
- **3 puntos:** Tres endpoints, validaciones y regla de títulos duplicados.
- **1 punto:** README, evidencias y commits que muestran el trabajo.

**TOTAL: 10 PUNTOS**

---

## 12. Ampliación voluntaria (si ya has terminado)

Si has completado todos los requisitos anteriores, puedes ampliar la API con dos operaciones adicionales.

### 12.1. PATCH: modificar el estado de una incidencia

Añade:

`PATCH /api/v1/incidents/:id`

Debe permitir modificar únicamente el campo `resolved`.

Requisitos:

- Valida que el valor recibido sea de tipo boolean.
- Admite tanto `true` como `false`.
- Devuelve HTTP 404 si no existe el ID.
- Devuelve HTTP 200 y `data` con la incidencia actualizada si tiene éxito.

### 12.2. DELETE: eliminar una incidencia

Añade:

`DELETE /api/v1/incidents/:id`

Reglas de negocio:

- El servicio permite borrar una incidencia resuelta.
- Devuelve HTTP 409 si la incidencia está pendiente.
- Devuelve HTTP 404 si no existe el ID.
- Devuelve HTTP 200 y `data` si la operación tiene éxito.

**Esta ampliación es voluntaria y no es necesaria para obtener la puntuación completa de la actividad.**
