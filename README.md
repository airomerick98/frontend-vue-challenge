# 🚀 Frontend Vue Challenge

Aplicación web desarrollada con **Nuxt 3**, **Vue 3**, **TypeScript**, **Pinia** y **TailwindCSS**, enfocada en una arquitectura modular, escalable y mantenible siguiendo buenas prácticas modernas del ecosistema Vue.

---

# 📌 Descripción

Este proyecto implementa una aplicación frontend con arquitectura limpia y separación de responsabilidades, utilizando **Nuxt 3** como framework principal para aprovechar:

* Server API integrada (Nitro)
* Rendering optimizado
* Auto-imports
* Escalabilidad por módulos
* Tipado fuerte con TypeScript

La aplicación incluye funcionalidades relacionadas a autenticación y operaciones de conversión (exchange), con validaciones estructuradas y estado global controlado mediante **Pinia**.

---

# 🧱 Stack Tecnológico

| Tecnología           | Uso                       |
| -------------------- | ------------------------- |
| **Nuxt 3**           | Framework principal       |
| **Vue 3**            | UI Framework              |
| **TypeScript**       | Tipado estático           |
| **Pinia**            | Manejo de estado global   |
| **TailwindCSS**      | Estilado                  |
| **ESLint**           | Calidad de código         |

---

# 🏗 Arquitectura del Proyecto

El proyecto sigue una **arquitectura modular por responsabilidades**, facilitando mantenibilidad, testing y escalabilidad.

```
FRONTEND-VUE-CHALLENGE
│
├── app/
│   ├── components/        # Componentes reutilizables
│   ├── composables/       # Hooks reutilizables
│   ├── layouts/           # Layouts globales
│   ├── pages/             # Vistas (routing automático)
│   ├── stores/            # Pinia stores
│   ├── types/             # Tipos TypeScript
│   ├── utils/             # Funciones utilitarias
│   ├── validators/        # Validaciones de formularios
│   │   ├── loginForm.validator.ts
│   │   ├── registerForm.validator.ts
│   │
│   └── app.vue
│
├── server/
│   └── api/
│       └── exchange/
│           ├── calculates.get.ts
│           ├── current.get.ts
│
├── assets/                # Recursos estáticos
├── public/                # Archivos públicos
├── mocks/                 # Datos mock
│
├── .env
├── nuxt.config.ts
├── tailwind.config.ts
├── tsconfig.json
└── package.json
```

---

# 🧠 Principios Arquitectónicos

Este proyecto aplica:

## ✔ Separation of Concerns

Cada capa tiene responsabilidades claras:

| Capa        | Responsabilidad     |
| ----------- | ------------------- |
| components  | UI reusable         |
| composables | lógica reutilizable |
| stores      | estado global       |
| services    | acceso a datos      |
| validators  | validación          |
| server/api  | backend interno     |

---

## ✔ Modularidad

Cada funcionalidad puede crecer sin afectar otras partes del sistema.

Ejemplo:

```
auth
exchange
user
operations
```

---

## ✔ Escalabilidad

La estructura permite:

* Agregar nuevas features fácilmente
* Integrar APIs externas
* Implementar testing
* Migrar a micro-frontends si es necesario

---

# 🔄 Flujo de Datos

El flujo recomendado dentro del proyecto:

```
Page
 ↓
Component
 ↓
Composable
 ↓
Service
 ↓
API
```

Ejemplo:

```
LoginForm.vue
 ↓
useAuth.ts
 ↓
auth.service.ts
 ↓
/api/auth/login
```

---

# 🧩 Server API (Nitro)

Nuxt permite definir endpoints internos:

```
server/api/exchange/current.get.ts
server/api/exchange/calculates.get.ts
```

Ejemplo:

```ts
export default defineEventHandler(async () => {
  return {
    rate: 3.75
  }
})
```

Esto permite:

* centralizar lógica
* proteger tokens
* mockear APIs externas

---

# 🧪 Validaciones

Las validaciones se separan en:

```
validators/
 ├─ loginForm.validator.ts
 ├─ registerForm.validator.ts
```

---

# 🗂 Estado Global (Pinia)

Los stores se definen en:

```
stores/
```

Ejemplo:

```ts
export const useUserStore = defineStore('user', {
  state: () => ({
    user: null
  })
})
```

---

# 🎨 Estilos

Se utiliza:

* **TailwindCSS**
* Diseño responsive
* Componentización visual

Configuración en:

```
tailwind.config.ts
```

---

# ⚙️ Instalación

```bash
git clone <repo-url>

cd frontend-vue-challenge

npm install
```

---

# ▶️ Ejecución en Desarrollo

```bash
npm run dev
```

Servidor disponible en:

```
http://localhost:3000
```

---

# 🏗 Build para Producción

```bash
npm run build
```

Preview:

```bash
npm run preview
```

---

# 🌎 Variables de Entorno

Archivo:

```
.env
```

Ejemplo:

```env
URL_KAMBISTA=https://api.kambista.com/v1/exchange/kambista/current
```

---

# 🧪 Mocking

Los mocks se ubican en:

```
mocks/
```

Permiten:

* simular APIs
* testear sin backend

---

# 📦 Buenas Prácticas Aplicadas

✔ Tipado fuerte
✔ Separación por responsabilidades
✔ Arquitectura modular
✔ Composables reutilizables
✔ Validación desacoplada
✔ Estado centralizado
✔ API interna estructurada

---


# 🧪 Testing (Recomendado)

Se recomienda integrar:

* **Vitest**
* **Vue Testing Library**

Ejemplo:

```bash
npm install vitest
```

---

# 📊 Performance

Nuxt 3 permite:

* lazy loading
* SSR/CSR híbrido
* optimización automática

---

# 🧠 Consideraciones Técnicas

Este proyecto prioriza:

* legibilidad
* mantenibilidad
* escalabilidad
* desacoplamiento

Siguiendo principios:

* SOLID
* DRY
* Clean Architecture

---

# 👨‍💻 Autor

Desarrollado como parte de un desafío técnico utilizando Vue 3 y Nuxt 3 con arquitectura moderna.

---

# 📄 Licencia

MIT License
