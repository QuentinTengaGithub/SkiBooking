# SkiBooking

A modern **ski resort booking platform** built with **Nuxt 4**, **Vue 3** and **TypeScript**. The application provides an intuitive user experience for discovering ski destinations, exploring detailed resort information and booking winter holidays through a responsive interface.

![Nuxt](https://img.shields.io/badge/Nuxt-4-00DC82?logo=nuxtdotjs)
![Vue.js](https://img.shields.io/badge/Vue.js-3-42B883?logo=vue.js)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-38BDF8?logo=tailwindcss)
![Pinia](https://img.shields.io/badge/Pinia-State%20Management-FDD835)

---

# Live Demo

**Application**

https://skibookingquentintenga.netlify.app/

---

# Overview

SkiBooking is a frontend project inspired by modern travel booking platforms.

The application allows users to browse ski resorts, explore destination details and complete a booking journey.

One of the main technical objectives of the project was to strengthen an initially partially typed Nuxt application into a **strictly checked TypeScript codebase**, with shared domain models between the frontend, Pinia stores and Nitro server APIs.

---

# Features

### Destination Discovery

* Browse ski resorts
* Search and filtering
* Interactive destination cards
* Detailed resort pages
* Dynamic Unsplash imagery

### Booking Experience

* Resort selection
* Date selection
* Number of travellers
* Dynamic price calculation
* Reservation summary
* Confirmation page
* Persistent reservation state

### Responsive Design

* Desktop experience
* Tablet optimization
* Mobile-friendly layouts
* Adaptive navigation

---

# Tech Stack

## Frontend

* Nuxt 4
* Vue 3
* TypeScript
* Tailwind CSS

## State Management

* Pinia

## Server

* Nuxt / Nitro server routes

## APIs

* Unsplash API

## Tooling

* Vite
* vue-tsc
* Git
* Netlify

---

# TypeScript Migration

The project originally contained TypeScript files but several parts of the application were still weakly typed or written in JavaScript.

The migration was therefore not limited to adding `lang="ts"` to Vue components. The objective was to introduce reliable domain models, remove unsafe types and establish shared contracts between the frontend and backend.

## Migration results

After the migration:

```text
Explicit `any` types                 0
Application `as` assertions          0
Vue scripts without TypeScript       0
Typecheck errors                     0
Production build errors              0
```

The project is validated with:

```bash
npm run typecheck
```

and:

```bash
npm run build
```

---

## Main migration challenges

### 1. TypeScript / vue-tsc compatibility

The first typecheck failed before analysing the application:

```text
ERR_PACKAGE_PATH_NOT_EXPORTED
Package subpath './lib/tsc' is not defined by "exports"
```

The project was using:

```text
typescript@7.0.2
vue-tsc@3.3.11
```

The toolchain was stabilized by using TypeScript 6:

```bash
npm install --save-dev typescript@6
```

This allowed `nuxt typecheck` to run correctly.

---

### 2. Node.js environment types

Server code using:

```ts
process.env.UNSPLASH_ACCESS_KEY
```

was initially rejected because Node.js types were not available.

The Node type definitions were added:

```bash
npm install --save-dev @types/node
```

---

### 3. Unsafe array access

Strict type checking revealed that indexed array access could theoretically return `undefined`.

For example:

```ts
const amenity = AMENITIES_POOL[index]
```

was inferred as:

```ts
string | undefined
```

The code was changed to explicitly narrow the value before using it:

```ts
if (amenity !== undefined && !out.includes(amenity)) {
  out.push(amenity)
}
```

The migration therefore introduced explicit handling of values that could be absent instead of assuming their existence.

---

### 4. Pinia store typing

The reservation store originally used:

```ts
sejour: null as any
```

and:

```ts
setSejour(sejour: any)
```

This effectively disabled TypeScript validation for one of the application's central pieces of state.

The store now uses the shared domain model:

```ts
state: (): { sejour: Sejour | null } => ({
  sejour: null
})
```

and:

```ts
setSejour(sejour: Sejour) {
  this.sejour = sejour
}
```

The migration also revealed that the custom `hydrate()` method had incorrectly been declared outside Pinia's `actions`.

Moving it into `actions` restored the correct Pinia store context and typing of `this`.

---

### 5. Shared domain model

Several parts of the application had their own local definition of `Sejour`.

This created different contracts representing the same domain entity.

The model was centralized into:

```text
shared/types/sejour.ts
```

The same `Sejour` type is now consumed by:

```text
Server data
    │
    ├── Nitro APIs
    ├── Vue pages
    ├── useFetch
    └── Pinia store
```

This prevents frontend and backend representations of a ski stay from silently diverging.

---

### 6. Runtime validation of localStorage

Typing the Pinia state was not enough because data stored in `localStorage` enters the application at runtime.

This code was unsafe:

```ts
this.sejour = JSON.parse(raw)
```

`JSON.parse()` does not guarantee that the stored value still respects the `Sejour` model.

The parsed value is now treated as `unknown`:

```ts
const parsed: unknown = JSON.parse(raw)
```

and validated before entering the store:

```ts
if (isSejour(parsed)) {
  this.sejour = parsed
}
```

A reusable TypeScript type guard was introduced in:

```text
shared/guards/sejour.ts
```

with:

```ts
export function isSejour(value: unknown): value is Sejour
```

This provides both compile-time narrowing and runtime validation.

---

### 7. Removing unsafe type assertions

The project previously contained assertions such as:

```ts
const slug = route.params.slug as string
```

Instead of forcing the type, route parameters are now checked before being used:

```ts
const slugParam = route.params.slug

if (typeof slugParam !== 'string') {
  throw createError({
    statusCode: 400,
    statusMessage: 'Slug invalide'
  })
}

const slug = slugParam
```

The same principle was applied to object validation, resulting in no remaining application-level `as` assertions.

---

### 8. Shared API contracts

The list API initially had its response shape declared directly inside the Vue page.

The response is now represented by shared types:

```ts
export type SejourListItem = Sejour & {
  coverUrl: string
}

export type SejoursResponse = {
  items: SejourListItem[]
  total: number
  page: number
  pageSize: number
}
```

The server explicitly satisfies this contract:

```ts
const response: SejoursResponse = {
  items: enriched,
  total,
  page,
  pageSize
}
```

while the frontend consumes the same contract:

```ts
useFetch<SejoursResponse>('/api/sejours')
```

This gives both sides of the application a common definition of the API response.

---

### 9. Nuxt client/server environment

Legacy Nuxt checks using:

```ts
process.client
```

were replaced by:

```ts
import.meta.client
```

before accessing browser-only APIs such as `localStorage`.

This makes the client/server boundary explicit and aligns the code with the modern Nuxt/Vite environment.

---

### 10. TypeScript revealed an actual application bug

The reservation page was still written in JavaScript and contained:

```ts
reservationStore.sejour?.prix
```

After converting the component to:

```vue
<script setup lang="ts">
```

TypeScript reported:

```text
Property 'prix' does not exist on type 'Sejour'
```

The actual domain property was:

```ts
prixParNuit
```

The implementation was corrected to:

```ts
const nightlyPrice = computed(
  () => reservationStore.sejour?.prixParNuit ?? 0
)
```

This was an example where the migration did more than improve developer tooling: it exposed a real inconsistency that JavaScript allowed to fail silently at runtime.

---

# TypeScript Architecture

The final shared typing architecture is:

```text
shared/
├── guards/
│   └── sejour.ts
└── types/
    └── sejour.ts
```

The shared types are consumed across the application:

```text
                 shared/types
                      │
          ┌───────────┼───────────┐
          │           │           │
       Vue pages    Pinia      Nitro API
          │           │           │
          └───────────┼───────────┘
                      │
                Same contracts
```

This approach keeps domain models independent from a specific frontend component, store or server route.

---

# Project Structure

```text
app/
├── components/
├── layouts/
└── pages/
    ├── reservation/
    └── sejours/

server/
├── api/
├── data/
└── utils/

shared/
├── guards/
└── types/

stores/
└── reservation.ts

public/
```

---

# Installation

Clone the repository:

```bash
git clone https://github.com/QuentinTengaGithub/SkiBooking.git
```

Go to the project directory:

```bash
cd SkiBooking
```

Install dependencies:

```bash
npm install
```

Run the development server:

```bash
npm run dev
```

Open:

```text
http://localhost:3000
```

---

# Type Checking

Run the complete Nuxt TypeScript validation:

```bash
npm run typecheck
```

The command executes:

```bash
nuxt typecheck
```

---

# Production Build

Validate the production build with:

```bash
npm run build
```

Both the TypeScript typecheck and the Nuxt production build currently complete successfully.

---

# Learning Objectives

This project demonstrates:

* Nuxt 4 application architecture
* Vue 3 Composition API
* TypeScript migration of an existing application
* Type narrowing
* Union and intersection types
* Type guards and runtime validation
* Shared frontend/backend contracts
* Typed Pinia state and actions
* Typed Nuxt API responses
* Safe handling of external data
* Client/server boundaries in Nuxt
* Component-driven development
* Responsive UI development

---

# Future Improvements

* User authentication
* Payment integration
* Booking history
* Favorites system
* Availability management
* Reviews and ratings
* Interactive maps
* Automated tests
* CI typecheck and build validation

---

# Repository

GitHub

https://github.com/QuentinTengaGithub/SkiBooking

---

# Author

**Quentin Tenga**

Frontend Developer

Specialized in:

* Vue.js
* Nuxt
* React
* Next.js
* TypeScript
* Angular
* Responsive Design
* UI / UX
* Frontend Architecture

## Links

**Portfolio**

https://quentintenga.netlify.app/

**LinkedIn**

https://www.linkedin.com/in/quentin-tenga/

**GitHub**

https://github.com/QuentinTengaGithub
