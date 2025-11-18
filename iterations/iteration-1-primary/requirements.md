# Iteration 1: Primary/Foundation Requirements

## Overview
Core foundational features that form the base of the platform. These are the simplest, most essential components that all other features depend on.

## Focus
Core data models, basic CRUD operations, authentication, and fundamental infrastructure.

---

## 1. Authentication & Authorization

### 1.1 User Registration
- **Customer Registration** (`FR-AUTH-001` to `FR-AUTH-006`)
  - Email/phone registration
  - Password creation with validation
  - OTP verification for phone/email
  - Account activation flow
  - Duplicate account prevention

- **Vendor Registration** (`FR-VEND-001`)
  - Business email/phone registration
  - Initial account creation (pending verification)
  - Draft state management

- **Rider Registration** (`FR-RIDER-001`)
  - Personal details registration
  - Initial account creation (pending verification)
  - Draft state management

- **Admin Account Creation** (`FR-AUTH-012` to `FR-AUTH-016`)
  - Admin account creation (super-admin only)
  - Sub-admin role assignment (support, finance)

### 1.2 Authentication
- Login endpoint (email/phone + password)
- JWT token generation and validation
- Token refresh mechanism
- Session management
- Password reset flow
- Account lockout after failed attempts

### 1.3 Role-Based Access Control (RBAC)
- Role definitions: Customer, Vendor, Rider, Admin (Full, Support, Finance)
- Permission matrix structure
- Middleware for route protection
- Role-based endpoint access control
- Sub-admin permission enforcement:
  - Support Admin: User management, orders, disputes, support console
  - Finance Admin: Financial reports, payouts, platform settings (financial)
  - Full Admin: Complete access

---

## 2. User Profiles & Basic CRUD

### 2.1 Customer Profile (`FR-AUTH-017` to `FR-AUTH-020`)
- **Data Model**:
  - Personal details (name, email, phone, DOB)
  - Profile picture upload
  - Language preference (FR/EN)
  - Account status (active, suspended, deleted)
  - Created/updated timestamps

- **Endpoints**:
  - `GET /api/customers/profile` - Get own profile
  - `PUT /api/customers/profile` - Update profile
  - `POST /api/customers/profile/picture` - Upload profile picture
  - `PUT /api/customers/password` - Change password
  - `DELETE /api/customers/account` - Delete account

### 2.2 Vendor Profile (`FR-VEND-001` to `FR-VEND-007`)
- **Data Model**:
  - Business name, owner name
  - Contact numbers, email
  - Business description
  - Logo, banner, gallery images
  - Verification status (pending, approved, rejected)
  - Account status (active, suspended, offline)
  - Categories
  - Created/updated timestamps

- **Endpoints**:
  - `GET /api/vendors/profile` - Get own profile
  - `PUT /api/vendors/profile` - Update profile
  - `POST /api/vendors/profile/images` - Upload images
  - `PUT /api/vendors/password` - Change password

### 2.3 Rider Profile (`FR-RIDER-045` to `FR-RIDER-049`)
- **Data Model**:
  - Personal details (name, email, phone, DOB)
  - Emergency contact
  - Verification status (pending, approved, rejected)
  - Account status (active, suspended, offline)
  - Vehicle information (type, plate, color)
  - Created/updated timestamps

- **Endpoints**:
  - `GET /api/riders/profile` - Get own profile
  - `PUT /api/riders/profile` - Update profile
  - `PUT /api/riders/password` - Change password

### 2.4 Admin Profile
- **Data Model**:
  - Admin details (name, email, role)
  - Role type (full, support, finance)
  - Permissions array
  - Last login timestamp
  - Account status

- **Endpoints**:
  - `GET /api/admins/profile` - Get own profile
  - `PUT /api/admins/profile` - Update profile

---

## 3. Address Management

### 3.1 Customer Addresses (`FR-CUST-011` to `FR-CUST-016`)
- **Data Model**:
  - Address nickname
  - Street address
  - City, region
  - Coordinates (latitude, longitude)
  - Delivery instructions
  - Building access details
  - Is default flag
  - Customer ID (foreign key)

- **Endpoints**:
  - `GET /api/customers/addresses` - List addresses
  - `POST /api/customers/addresses` - Create address
  - `PUT /api/customers/addresses/:id` - Update address
  - `DELETE /api/customers/addresses/:id` - Delete address
  - `PUT /api/customers/addresses/:id/default` - Set default

### 3.2 Vendor Location
- **Data Model**:
  - Market location
  - Stall address
  - Coordinates (latitude, longitude)
  - Service areas (zones)
  - Vendor ID (foreign key)

- **Endpoints**:
  - `GET /api/vendors/location` - Get location
  - `PUT /api/vendors/location` - Update location

---

## 4. Product Catalog - Basic CRUD

### 4.1 Categories (`FR-VEND-027` to `FR-VEND-036`)
- **Data Model**:
  - Category name (FR/EN)
  - Description
  - Icon/image
  - Display order
  - Is active flag
  - Created/updated timestamps

- **Endpoints**:
  - `GET /api/categories` - List all categories (public)
  - `GET /api/categories/:id` - Get category details
  - `POST /api/admin/categories` - Create category (admin only)
  - `PUT /api/admin/categories/:id` - Update category
  - `DELETE /api/admin/categories/:id` - Delete category

### 4.2 Products (`FR-VEND-027` to `FR-VEND-036`)
- **Data Model**:
  - Product name
  - Description
  - Price
  - Unit (kg, bunch, piece)
  - Category ID (foreign key)
  - Vendor ID (foreign key)
  - Stock quantity (optional)
  - Is available flag
  - Images (array, min 1, max 5)
  - Preparation notes
  - Created/updated timestamps

- **Endpoints**:
  - `GET /api/products` - List products (with filters)
  - `GET /api/products/:id` - Get product details
  - `GET /api/vendors/:vendorId/products` - Get vendor products
  - `POST /api/vendors/products` - Create product (vendor only)
  - `PUT /api/vendors/products/:id` - Update product
  - `DELETE /api/vendors/products/:id` - Delete product
  - `PUT /api/vendors/products/:id/availability` - Toggle availability

---

## 5. Document Upload & Storage

### 5.1 Document Management
- **Supported Document Types**:
  - Images (JPG, PNG) - max 5MB
  - PDF documents - max 10MB
  - National ID, driver's license, business license
  - Vehicle registration
  - Selfie verification
  - Stall photos

- **Storage**:
  - Cloud storage integration (S3/Cloudinary)
  - File validation (type, size)
  - Secure URL generation
  - Document metadata storage

- **Endpoints**:
  - `POST /api/upload/documents` - Upload document
  - `GET /api/documents/:id` - Get document (with auth)
  - `DELETE /api/documents/:id` - Delete document

### 5.2 Vendor Documents (`FR-VEND-001` to `FR-VEND-007`)
- National ID
- Business license
- Stall photos (multiple)
- Document status tracking (pending, approved, rejected)

### 5.3 Rider Documents (`FR-RIDER-001` to `FR-RIDER-006`)
- National ID
- Driver's license
- Vehicle registration
- Selfie verification
- Proof of insurance (optional)
- Document status tracking

---

## 6. Basic Admin Dashboard

### 6.1 Read-Only KPIs (`FR-ADMIN-001` to `FR-ADMIN-005`)
- **Metrics**:
  - Total users (customers, vendors, riders)
  - Active vendors count
  - Active riders count
  - Open orders count
  - GMV today
  - Last 7 days trends (orders, revenue)

- **Endpoints**:
  - `GET /api/admin/dashboard/stats` - Get KPI stats
  - `GET /api/admin/dashboard/trends` - Get trend data

### 6.2 Pending Approvals Panel
- Pending vendor applications count
- Pending rider applications count
- Pending disputes count
- Pending payout requests count

- **Endpoints**:
  - `GET /api/admin/dashboard/pending` - Get pending counts

---

## 7. Database Schema & Migrations

### 7.1 Core Tables
- `users` - Base user table (polymorphic)
- `customers` - Customer-specific data
- `vendors` - Vendor-specific data
- `riders` - Rider-specific data
- `admins` - Admin-specific data
- `addresses` - Customer addresses
- `categories` - Product categories
- `products` - Product catalog
- `documents` - Document storage metadata
- `roles` - Role definitions
- `permissions` - Permission definitions
- `role_permissions` - Role-permission mapping

### 7.2 Database Requirements
- PostgreSQL recommended
- Migration system (e.g., Knex.js, Prisma)
- Indexes on foreign keys and frequently queried fields
- Soft deletes for user accounts
- Timestamps (created_at, updated_at) on all tables

---

## 8. API Structure & Routing

### 8.1 API Architecture
- RESTful API design
- Versioning (`/api/v1/`)
- Consistent response format
- Error handling middleware
- Request validation middleware
- Rate limiting
- CORS configuration

### 8.2 Response Format
```json
{
  "success": true,
  "data": {},
  "message": "Success message",
  "errors": []
}
```

### 8.3 Error Handling
- Standard HTTP status codes
- Consistent error response format
- Validation error details
- Authentication/authorization errors

---

## 9. Configuration & Environment

### 9.1 Environment Variables
- Database connection strings
- JWT secret keys
- File storage credentials
- API keys (to be added in later iterations)
- Environment (development, staging, production)

### 9.2 Application Configuration
- Server port
- CORS origins
- Rate limit settings
- File upload limits
- Password requirements

---

## Dependencies

### Required Libraries/Services
- Authentication: JWT library (jsonwebtoken, passport)
- Password hashing: bcrypt
- File upload: multer, cloud storage SDK
- Database ORM: Prisma/TypeORM/Knex
- Validation: Joi/Zod/express-validator
- API framework: Express.js/Nest.js/Fastify

---

## Success Criteria

- [ ] Users can register and authenticate
- [ ] RBAC is implemented and enforced
- [ ] All user types can manage their profiles
- [ ] Products and categories can be created/read/updated/deleted
- [ ] Documents can be uploaded and stored securely
- [ ] Admin dashboard displays basic KPIs
- [ ] Database schema is defined and migrations run
- [ ] API structure is consistent and documented

---

## Notes

- This iteration focuses on foundational features only
- No business logic beyond basic CRUD
- No external service integrations
- No real-time features
- No complex calculations or workflows

