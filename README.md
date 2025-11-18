# ASO Market Runner Backend

NestJS backend application for ASO Market Runner marketplace platform.

## Technology Stack

- **Framework**: NestJS
- **Database**: Neon (Serverless PostgreSQL)
- **ORM**: Prisma
- **Language**: TypeScript
- **Authentication**: JWT (Passport)

## Prerequisites

- Node.js (v18 or higher)
- npm or yarn
- Neon PostgreSQL database account

## Setup Instructions

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure Environment Variables

Create a `.env` file in the root directory:

```bash
cp .env.example .env
```

Update the `.env` file with your configuration:

```env
# Database (Neon PostgreSQL)
DATABASE_URL="postgresql://user:password@host:5432/database?schema=public"

# JWT
JWT_SECRET=your-secret-key-here
JWT_EXPIRES_IN=7d
JWT_REFRESH_SECRET=your-refresh-secret-key-here
JWT_REFRESH_EXPIRES_IN=30d

# Application
PORT=3000
NODE_ENV=development

# CORS
CORS_ORIGIN=http://localhost:3000
```

### 3. Setup Neon Database

1. Create a Neon account at [neon.tech](https://neon.tech)
2. Create a new project
3. Copy the connection string to `DATABASE_URL` in your `.env` file

### 4. Generate Prisma Client

```bash
npx prisma generate
```

### 5. Run Database Migrations

```bash
npx prisma migrate dev --name init
```

### 6. Start the Application

Development mode:
```bash
npm run start:dev
```

Production mode:
```bash
npm run build
npm run start:prod
```

## API Documentation

Once the application is running, access Swagger documentation at:
- http://localhost:3000/api/docs

## Project Structure

```
src/
├── auth/              # Authentication module
├── users/             # User management
├── products/          # Product catalog
├── categories/        # Category management
├── addresses/         # Address management
├── documents/         # Document upload/storage
├── admin/             # Admin dashboard
├── common/            # Shared modules, guards, decorators
├── config/            # Configuration
├── database/          # Prisma service
└── main.ts            # Application entry point
```

## API Endpoints

### Authentication
- `POST /api/v1/auth/register/customer` - Register customer
- `POST /api/v1/auth/register/vendor` - Register vendor
- `POST /api/v1/auth/register/rider` - Register rider
- `POST /api/v1/auth/login` - Login
- `POST /api/v1/auth/refresh` - Refresh token

### Users
- `GET /api/v1/users/profile` - Get current user profile (Protected)

### Categories
- `GET /api/v1/categories` - Get all categories (Public)
- `GET /api/v1/categories/:id` - Get category by ID (Public)

### Products
- `GET /api/v1/products` - Get all products (Public)
- `GET /api/v1/products/:id` - Get product by ID (Public)

### Admin
- `GET /api/v1/admin/dashboard/stats` - Get dashboard statistics (Admin only)

## Development

### Database Migrations

Create a new migration:
```bash
npx prisma migrate dev --name migration-name
```

Apply migrations:
```bash
npx prisma migrate deploy
```

### Prisma Studio

View and edit database data:
```bash
npx prisma studio
```

## Testing

```bash
# unit tests
npm run test

# e2e tests
npm run test:e2e

# test coverage
npm run test:cov
```

## License

Proprietary
