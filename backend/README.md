# Backend API (Nest.js)

A high-performance Nest.js API built with TypeScript, Prisma 7, and JWT Authentication.

## 🏗️ Architecture & Folder Structure

The backend follows the standard Nest.js modular architecture:

### 1. `src/` (Source Code)

- **Modules**: Feature-based folders (e.g., `auth`, `mail`).
  - `*.module.ts`: Defines the module and its dependencies.
  - `*.controller.ts`: Handles incoming requests and routing.
  - `*.service.ts`: Contains business logic and database interactions.
  - `dto/`: Data Transfer Objects for request validation (using `class-validator`).
- **`prisma.service.ts`**: Centralized Prisma Client instance using the **Prisma 7 Driver Adapter**.

### 2. `prisma/` (Database Layer)

- **`schema.prisma`**: The source of truth for database models.
- **`migrations/`**: Automatically generated SQL migration files.

### 3. Root Config

- **`prisma.config.ts`**: New configuration style for Prisma 7 compatibility.
- **`.env`**: Environment variables (Database, JWT, Email).

---

## 🔐 Features

- **Auth**: JWT based Login, Register, Forgot Password, and Reset Password.
- **Validation**: Strict TypeScript types (`noImplicitAny: true`) and runtime validation via DTOs.
- **Documentation**: Interactive **Scalar UI** (Modern Swagger).

---

## 🚀 How to Run

1. **Install Dependencies**:

   ```bash
   npm install
   ```

2. **Sync Database**:

   ```bash
   npx prisma migrate dev
   ```

3. **Start Server**:

   ```bash
   pnpm run dev
   ```

4. **Build for Production**:

   ```bash
   pnpm run build
   ```

5. **Explore API**:
   Open [http://localhost:3000/reference](http://localhost:3000/reference) for the Scalar Documentation.

## 📧 Email Testing

For Forgot Password features, it is recommended to use a service like **Mailtrap** or any SMTP provider by updating the `.env` file.
