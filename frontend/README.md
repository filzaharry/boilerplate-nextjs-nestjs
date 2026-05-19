# Frontend Dashboard (Next.js)

A modern Next.js 14+ application with App Router, TypeScript, Tailwind CSS, and Zustand.

## 🏗️ Architecture & Folder Structure

This project follows a structured approach for security and maintainability:

### 1. `src/app/api` (Server-Side Routes)

- **Purpose**: Acts as a thin wrapper (proxy) between the client and the actual backend.
- **Why**: Keeps the `API_BACKEND` URL and secrets secure on the server side.
- **Rule**: Every API call from the browser should go through these local routes first.

### 2. `src/services` (Backend Connectors)

- **Purpose**: Encapsulates the logic for communicating with the NestJS backend.
- **Usage**: Used by the API routes to fetch data using `backendFetch`.

### 3. `src/store` (State Management)

- **Purpose**: Managed using **Zustand**.
- **Usage**: Global state like user session, UI themes, or complex dashboard data.

### 4. `src/types` (TypeScript Definitions)

- **Purpose**: Centralized TypeScript interfaces for API requests, responses, and global objects.
- **Rule**: NO `any` allowed. Always use proper interfaces.

### 5. `src/lib` (Utilities)

- **Purpose**: Shared helpers like `api-handler.ts` (the core fetch wrapper).

---

## 🚀 How to Run

1. **Install Dependencies**:

   ```bash
   npm install
   ```

2. **Setup Environment**:
   Create a `.env.local` file:

   ```env
   API_BACKEND=http://localhost:3000
   ```

3. **Start Development Server**:
   ```bash
   pnpm run dev
   ```

4. **Build for Production**:
   ```bash
   pnpm run build
   ```
   Open [http://localhost:3001](http://localhost:3001) (or the assigned port).

## 🎨 Styling

Uses **Tailwind CSS** with a pre-configured theme. Components are located within `src/app` or can be moved to a `src/components` folder as the project grows.
