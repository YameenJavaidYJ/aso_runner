# Iteration 2: Basic Operations Requirements

## Overview
Essential business workflows that enable core marketplace functionality. These features build upon the foundation from Iteration 1.

## Focus
Order management, cart operations, verification workflows, search functionality, and basic administrative operations.

---

## 1. Cart Management

### 1.1 Cart Operations (`FR-CUST-017` to `FR-CUST-022`)
- **Data Model**:
  - Customer ID (foreign key)
  - Vendor ID (foreign key) - single vendor per cart
  - Cart items (array)
  - Created/updated timestamps
  - Expiration (auto-clear after X days)

- **Cart Item Model**:
  - Product ID (foreign key)
  - Quantity
  - Unit
  - Price snapshot (at time of add)
  - Notes (optional)

- **Endpoints**:
  - `GET /api/customers/cart` - Get current cart
  - `POST /api/customers/cart/items` - Add item to cart
  - `PUT /api/customers/cart/items/:itemId` - Update item quantity
  - `DELETE /api/customers/cart/items/:itemId` - Remove item
  - `DELETE /api/customers/cart` - Clear cart
  - `POST /api/customers/cart/validate` - Validate cart (check availability, prices)

- **Business Rules**:
  - Single vendor per cart enforcement
  - Warning when switching vendors
  - Price validation (compare with current product price)
  - Stock availability check
  - Auto-remove unavailable items

---

## 2. Order Creation & Basic Status Management

### 2.1 Order Creation (`FR-CUST-017` to `FR-CUST-035`)
- **Data Model**:
  - Order ID (unique)
  - Customer ID (foreign key)
  - Vendor ID (foreign key)
  - Rider ID (foreign key, nullable - assigned later)
  - Delivery address ID (foreign key)
  - Order status (enum)
  - Order items (array)
  - Subtotal, delivery fee, commission, total
  - Payment method
  - Payment status
  - Created/updated timestamps

- **Order Status Flow**:
  - `ORDER_RECEIVED` → `VENDOR_ACCEPTED` → `PREPARING` → `READY_FOR_PICKUP` → `RIDER_ASSIGNED` → `PICKED_UP` → `OUT_FOR_DELIVERY` → `DELIVERED`
  - `CANCELLED` (can occur at various stages)

- **Endpoints**:
  - `POST /api/orders` - Create order from cart
  - `GET /api/orders/:id` - Get order details
  - `GET /api/customers/orders` - Get customer orders (with filters)
  - `GET /api/vendors/orders` - Get vendor orders (with filters)
  - `PUT /api/orders/:id/status` - Update order status (role-based)

### 2.2 Order Items
- **Data Model**:
  - Order ID (foreign key)
  - Product ID (foreign key)
  - Product name snapshot
  - Quantity
  - Unit
  - Price snapshot
  - Notes

---

## 3. Vendor/Rider Onboarding Workflows

### 3.1 Vendor Onboarding (`FR-VEND-001` to `FR-VEND-007`)
- **Onboarding Steps**:
  1. Business Basics (name, contact, location, categories)
  2. Operations (hours, prep time, max concurrent orders)
  3. Compliance (documents upload)
  4. Payment Setup (MoMo details)
  5. Review & Submit

- **Data Model**:
  - Vendor ID (foreign key)
  - Step completion status
  - Draft data (JSON field for incomplete steps)
  - Submission status (draft, submitted, approved, rejected)
  - Admin comments (for rejection)
  - Submitted at timestamp

- **Endpoints**:
  - `POST /api/vendors/onboarding/step/:stepNumber` - Save step data
  - `GET /api/vendors/onboarding/status` - Get onboarding status
  - `POST /api/vendors/onboarding/submit` - Submit for approval
  - `PUT /api/vendors/onboarding/resubmit` - Resubmit after rejection

### 3.2 Rider Onboarding (`FR-RIDER-001` to `FR-RIDER-006`)
- **Onboarding Steps**:
  1. Personal details
  2. Vehicle details
  3. Document uploads
  4. Service zones selection
  5. Terms & safety acknowledgment

- **Data Model**:
  - Rider ID (foreign key)
  - Step completion status
  - Draft data
  - Submission status
  - Admin comments
  - Submitted at timestamp

- **Endpoints**:
  - `POST /api/riders/onboarding/step/:stepNumber` - Save step data
  - `GET /api/riders/onboarding/status` - Get onboarding status
  - `POST /api/riders/onboarding/submit` - Submit for approval
  - `PUT /api/riders/onboarding/resubmit` - Resubmit after rejection

---

## 4. Verification Status Management

### 4.1 Admin Verification Console (`FR-ADMIN-014` to `FR-ADMIN-028`)
- **Vendor Verification**:
  - Review vendor application
  - Validate documents
  - Check for duplicates
  - Approve or reject with reason
  - Request additional information

- **Rider Verification**:
  - Review rider application
  - Validate documents (ID, license, vehicle registration)
  - Check license expiry dates
  - Approve or reject with reason
  - Request re-verification

- **Endpoints**:
  - `GET /api/admin/verifications/vendors/pending` - Get pending vendor applications
  - `GET /api/admin/verifications/vendors/:id` - Get vendor application details
  - `POST /api/admin/verifications/vendors/:id/approve` - Approve vendor
  - `POST /api/admin/verifications/vendors/:id/reject` - Reject vendor
  - `GET /api/admin/verifications/riders/pending` - Get pending rider applications
  - `GET /api/admin/verifications/riders/:id` - Get rider application details
  - `POST /api/admin/verifications/riders/:id/approve` - Approve rider
  - `POST /api/admin/verifications/riders/:id/reject` - Reject rider

### 4.2 Verification Status Tracking
- Document-level status (pending, approved, rejected)
- Overall verification status
- Admin comments per document
- Resubmission capability

---

## 5. Basic Search & Filtering

### 5.1 Product Search (`FR-SEARCH-001` to `FR-SEARCH-007`)
- **Search Capabilities**:
  - Product name search (typeahead)
  - Category filtering
  - Vendor filtering
  - Price range filtering
  - Availability filtering
  - Location-based filtering (vendors in area)

- **Endpoints**:
  - `GET /api/products/search?q=query&category=id&minPrice=X&maxPrice=Y` - Search products
  - `GET /api/products/autocomplete?q=query` - Autocomplete suggestions

### 5.2 Vendor Search (`FR-CUST-001` to `FR-CUST-007`)
- **Search Capabilities**:
  - Vendor name search
  - Category filtering
  - Rating filtering
  - Distance-based sorting
  - Availability filtering
  - Location-based filtering

- **Endpoints**:
  - `GET /api/vendors/search?q=query&category=id&lat=X&lng=Y&radius=Z` - Search vendors
  - `GET /api/vendors?category=id&sort=distance&lat=X&lng=Y` - Filter vendors

### 5.3 Sorting Options
- Relevance
- Distance (requires coordinates)
- Rating
- Delivery fee
- Newest

---

## 6. Admin User Management

### 6.1 User Management Workspace (`FR-ADMIN-006` to `FR-ADMIN-013`)
- **Capabilities**:
  - List all users (customers, vendors, riders)
  - Filter by role, status, registration date
  - Search by name, email, phone
  - View user details
  - Suspend/reactivate users
  - Change user roles (admin only)
  - Reset passwords
  - Delete users (with confirmation)
  - View activity logs

- **Endpoints**:
  - `GET /api/admin/users` - List users (with filters)
  - `GET /api/admin/users/:id` - Get user details
  - `PUT /api/admin/users/:id/status` - Update user status (suspend/reactivate)
  - `PUT /api/admin/users/:id/role` - Change user role
  - `POST /api/admin/users/:id/reset-password` - Reset password
  - `DELETE /api/admin/users/:id` - Delete user
  - `GET /api/admin/users/:id/activity` - Get user activity log

### 6.2 User Status Management
- Status values: active, suspended, pending_verification, deleted
- Suspension reasons tracking
- Activity logging

---

## 7. Basic Analytics

### 7.1 Simple Aggregations
- **Customer Analytics**:
  - Total customers
  - Active customers (last 30 days)
  - New customers (by period)
  - Customer growth rate

- **Vendor Analytics**:
  - Total vendors
  - Active vendors
  - Verified vendors
  - Pending verifications

- **Rider Analytics**:
  - Total riders
  - Active riders
  - Verified riders
  - Pending verifications

- **Order Analytics**:
  - Total orders
  - Orders by status
  - Orders by period
  - Average order value

- **Endpoints**:
  - `GET /api/admin/analytics/users` - User statistics
  - `GET /api/admin/analytics/orders` - Order statistics
  - `GET /api/admin/analytics/overview` - Overview statistics

---

## 8. Order History & Retrieval

### 8.1 Customer Order History (`FR-CUST-047` to `FR-CUST-051`)
- **Endpoints**:
  - `GET /api/customers/orders` - Get customer orders
  - `GET /api/customers/orders/:id` - Get order details
  - `GET /api/customers/orders?status=active` - Filter by status
  - `GET /api/customers/orders?dateFrom=X&dateTo=Y` - Filter by date

- **Filters**:
  - Status (all, active, completed, cancelled)
  - Date range
  - Vendor
  - Order ID search

### 8.2 Vendor Order History
- **Endpoints**:
  - `GET /api/vendors/orders` - Get vendor orders
  - `GET /api/vendors/orders/:id` - Get order details
  - `GET /api/vendors/orders?status=pending` - Filter by status

### 8.3 Rider Delivery History (`FR-RIDER-041` to `FR-RIDER-044`)
- **Endpoints**:
  - `GET /api/riders/deliveries` - Get delivery history
  - `GET /api/riders/deliveries/:id` - Get delivery details
  - `GET /api/riders/deliveries?status=completed` - Filter by status

---

## 9. Profile Updates & Settings

### 9.1 Customer Settings (`FR-AUTH-017` to `FR-AUTH-020`)
- Profile updates
- Address management
- Payment preferences (MoMo numbers, card tokens)
- Notification preferences (stored, not yet used)
- Language preference
- Security settings (password change, session management)

### 9.2 Vendor Settings (`FR-VEND-056` to `FR-VEND-061`)
- Business profile updates
- Operating hours management
- Contact information
- Service areas
- Notification preferences
- Payment settings (MoMo account)

### 9.3 Rider Settings (`FR-RIDER-045` to `FR-RIDER-049`)
- Personal info updates
- Vehicle information updates
- Service zones
- Notification preferences
- Security settings

---

## 10. Support Ticket Creation (Basic)

### 10.1 Support Ticket System (`FR-HELP-001` to `FR-HELP-011`)
- **Data Model**:
  - Ticket ID
  - User ID (foreign key, nullable for anonymous)
  - User role (customer, vendor, rider)
  - Issue type (ordering, delivery, payment, account, safety)
  - Subject
  - Description
  - Attachments (array)
  - Status (new, in_review, resolved, closed)
  - Priority
  - Created/updated timestamps

- **Endpoints**:
  - `POST /api/support/tickets` - Create ticket
  - `GET /api/support/tickets` - List tickets (role-based)
  - `GET /api/support/tickets/:id` - Get ticket details
  - `PUT /api/support/tickets/:id/status` - Update status
  - `POST /api/support/tickets/:id/comments` - Add comment

### 10.2 FAQ System
- **Data Model**:
  - FAQ ID
  - Category
  - Question (FR/EN)
  - Answer (FR/EN)
  - Display order
  - Is active flag

- **Endpoints**:
  - `GET /api/support/faqs` - List FAQs (public)
  - `GET /api/support/faqs?category=X` - Filter by category

---

## 11. Operating Hours Management

### 11.1 Vendor Operating Hours (`FR-VEND-056` to `FR-VEND-061`)
- **Data Model**:
  - Vendor ID (foreign key)
  - Day of week (Monday-Sunday)
  - Open time
  - Close time
  - Is closed flag
  - Special closures (holidays, dates)

- **Endpoints**:
  - `GET /api/vendors/:id/hours` - Get operating hours
  - `PUT /api/vendors/hours` - Update operating hours
  - `POST /api/vendors/hours/special-closure` - Add special closure

- **Business Logic**:
  - Check if vendor is currently open
  - Validate order placement during operating hours
  - Handle timezone considerations

---

## 12. Service Zones Management

### 12.1 Zone Definitions
- **Data Model**:
  - Zone ID
  - Zone name
  - Zone boundaries (polygon coordinates)
  - Is active flag

- **Endpoints**:
  - `GET /api/zones` - List all zones
  - `GET /api/zones/:id` - Get zone details
  - `POST /api/admin/zones` - Create zone (admin only)
  - `PUT /api/admin/zones/:id` - Update zone
  - `DELETE /api/admin/zones/:id` - Delete zone

### 12.2 Rider Zone Selection (`FR-RIDER-001` to `FR-RIDER-006`)
- Riders select preferred service zones during onboarding
- Update zones in settings

- **Endpoints**:
  - `GET /api/riders/zones` - Get rider zones
  - `PUT /api/riders/zones` - Update rider zones

---

## Dependencies

### Required from Iteration 1
- User authentication & authorization
- User profiles
- Product catalog
- Address management
- Document storage

### New Dependencies
- Search indexing (optional, can use database full-text search initially)
- Date/time handling libraries
- File attachment handling

---

## Success Criteria

- [ ] Customers can add items to cart and create orders
- [ ] Orders can be tracked through basic status flow
- [ ] Vendor and rider onboarding workflows are functional
- [ ] Admin can verify and approve/reject applications
- [ ] Search and filtering work for products and vendors
- [ ] Admin can manage users (suspend, activate, etc.)
- [ ] Basic analytics are available
- [ ] Order history is accessible to all roles
- [ ] Support tickets can be created and managed
- [ ] Operating hours and zones are manageable

---

## Notes

- No payment processing yet (payment status is just a field)
- No real-time updates (polling or manual refresh)
- No complex calculations (earnings, commissions deferred)
- No external service integrations
- Basic search only (no advanced algorithms)

