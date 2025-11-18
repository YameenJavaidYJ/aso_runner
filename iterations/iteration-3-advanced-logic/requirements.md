# Iteration 3: Advanced Logic Requirements

## Overview
Complex business rules, workflows, and algorithms that enable sophisticated marketplace operations. These features require careful implementation of business logic and state management.

## Focus
Bargaining system, multi-stop batching, order assignment, earnings calculations, promotions, disputes, real-time updates, and automated workflows.

---

## 1. Bargaining/Negotiation System

### 1.1 Offer Management (`FR-CUST-008`, `FR-CUST-018`)
- **Data Model**:
  - Offer ID
  - Product ID (foreign key)
  - Customer ID (foreign key)
  - Vendor ID (foreign key)
  - Original price
  - Offered price
  - Counter offer price (nullable)
  - Status (pending, accepted, rejected, counter_offered, expired)
  - Expires at timestamp
  - Created/updated timestamps

- **Business Rules**:
  - Customer makes initial offer
  - Vendor can accept, reject, or counter-offer
  - Offers expire after configurable time (e.g., 24 hours)
  - Only one active offer per product per customer
  - Counter-offer creates new offer with vendor's price
  - Accepted offer locks price for that order

- **Endpoints**:
  - `POST /api/products/:productId/offers` - Create offer
  - `GET /api/products/:productId/offers` - Get product offers (vendor only)
  - `GET /api/customers/offers` - Get customer's offers
  - `GET /api/vendors/offers` - Get vendor's pending offers
  - `POST /api/offers/:id/accept` - Accept offer (vendor)
  - `POST /api/offers/:id/reject` - Reject offer (vendor)
  - `POST /api/offers/:id/counter` - Counter offer (vendor)
  - `PUT /api/offers/:id/accept-counter` - Accept counter offer (customer)
  - `DELETE /api/offers/:id` - Cancel offer (customer)

### 1.2 Offer Integration with Cart
- When adding product with accepted offer, use offer price
- Display offer status on product cards
- Show pending offers indicator

---

## 2. Multi-Stop Batching Logic

### 2.1 Batch Creation (`FR-RIDER-021`)
- **Data Model**:
  - Batch ID
  - Rider ID (foreign key, nullable until assigned)
  - Orders (array of order IDs)
  - Batch status (pending, assigned, in_progress, completed, cancelled)
  - Estimated total distance
  - Estimated total earnings
  - Created/updated timestamps

- **Business Rules**:
  - Group orders by proximity (pickup and delivery locations)
  - Maximum stops per batch (configurable, e.g., 5)
  - Maximum distance between stops (configurable)
  - Optimize route order (nearest neighbor or TSP algorithm)
  - Assign to available rider in zone
  - All orders in batch must be from same vendor or nearby vendors

- **Endpoints**:
  - `POST /api/admin/batches` - Create batch manually (admin)
  - `GET /api/batches` - List batches (role-based)
  - `GET /api/batches/:id` - Get batch details
  - `POST /api/batches/:id/assign` - Assign batch to rider
  - `PUT /api/batches/:id/status` - Update batch status

### 2.2 Automatic Batch Creation
- Algorithm to create batches from pending orders
- Run periodically (e.g., every 5 minutes)
- Consider:
  - Order age
  - Pickup location proximity
  - Delivery location proximity
  - Vendor preparation time
  - Rider availability

### 2.3 Batch Route Optimization
- Calculate optimal route order
- Estimate total distance and time
- Calculate earnings for batch
- Display route to rider

---

## 3. Order Assignment Algorithm

### 3.1 Rider Matching Logic
- **Matching Criteria**:
  - Rider is online and available
  - Rider is in same or nearby zone
  - Rider has capacity (not at max concurrent deliveries)
  - Rider acceptance rate above threshold
  - Rider rating above minimum
  - Distance from rider to pickup location
  - Rider's current location (if on delivery)

- **Assignment Algorithm**:
  1. Find available riders in zone
  2. Filter by capacity and performance metrics
  3. Calculate distance from rider to pickup
  4. Rank riders by:
     - Proximity to pickup
     - Acceptance rate
     - Rating
     - Current workload
  5. Assign to top-ranked rider
  6. Send delivery request (30-second timer)

- **Endpoints**:
  - `POST /api/orders/:id/assign-rider` - Manually assign rider (admin)
  - `POST /api/orders/:id/auto-assign` - Trigger auto-assignment
  - `GET /api/orders/:id/available-riders` - Get available riders for order

### 3.2 Delivery Request System (`FR-RIDER-015` to `FR-RIDER-021`)
- **Data Model**:
  - Request ID
  - Order ID (or Batch ID)
  - Rider ID (foreign key)
  - Request status (pending, accepted, declined, expired)
  - Expires at timestamp
  - Created timestamp

- **Business Rules**:
  - 30-second countdown timer
  - Auto-decline on timeout
  - Rider can accept or decline
  - If declined, assign to next available rider
  - Maximum retry attempts (e.g., 3 riders)

- **Endpoints**:
  - `POST /api/riders/delivery-requests/:id/accept` - Accept request
  - `POST /api/riders/delivery-requests/:id/decline` - Decline request
  - `GET /api/riders/delivery-requests/pending` - Get pending requests

---

## 4. Earnings Calculation

### 4.1 Rider Earnings (`FR-RIDER-032` to `FR-RIDER-040`)
- **Earnings Components**:
  - Base delivery fee (per order)
  - Distance-based fee
  - Surge multiplier (during peak times)
  - Bonus (for on-time delivery, high rating)
  - Tips (future)
  - Deductions (cancellations, penalties)

- **Data Model**:
  - Earnings ID
  - Rider ID (foreign key)
  - Order ID (foreign key)
  - Delivery ID (foreign key)
  - Base fee
  - Distance fee
  - Surge multiplier
  - Bonus amount
  - Deduction amount
  - Total earnings
  - Status (pending, available, paid_out, on_hold)
  - Calculated at timestamp

- **Calculation Logic**:
  ```
  Base Fee = Configurable base rate
  Distance Fee = Distance (km) × Rate per km
  Surge = Base Fee × Surge Multiplier (if applicable)
  Bonus = Configurable bonus (if criteria met)
  Total = Base Fee + Distance Fee + Surge + Bonus - Deductions
  ```

- **Endpoints**:
  - `GET /api/riders/earnings` - Get earnings summary
  - `GET /api/riders/earnings?period=today` - Filter by period
  - `GET /api/riders/earnings/breakdown` - Detailed breakdown
  - `GET /api/riders/earnings/balance` - Current balance (available, pending, on_hold)

### 4.2 Vendor Earnings (`FR-VEND-037` to `FR-VEND-047`)
- **Earnings Components**:
  - Product sales total
  - Commission deduction (platform fee)
  - Delivery fee (if vendor charges)
  - Refund deductions

- **Data Model**:
  - Earnings ID
  - Vendor ID (foreign key)
  - Order ID (foreign key)
  - Product total
  - Commission amount
  - Delivery fee (vendor portion)
  - Refund amount
  - Net earnings
  - Status (pending, available, paid_out, on_hold)
  - Calculated at timestamp

- **Calculation Logic**:
  ```
  Product Total = Sum of (product price × quantity) for all items
  Commission = Product Total × Commission Rate
  Net Earnings = Product Total - Commission - Refunds
  ```

- **Endpoints**:
  - `GET /api/vendors/earnings` - Get earnings summary
  - `GET /api/vendors/earnings?period=week` - Filter by period
  - `GET /api/vendors/earnings/breakdown` - Detailed breakdown
  - `GET /api/vendors/earnings/balance` - Current balance

### 4.3 Platform Commission
- Configurable commission rates per vendor category
- Commission calculation on order completion
- Commission tracking for financial reports

---

## 5. Promotions & Discount System

### 5.1 Promotion Management (`FR-ADMIN-038` to `FR-ADMIN-046`)
- **Data Model**:
  - Promotion ID
  - Code (unique, optional)
  - Type (percentage, fixed_amount, free_delivery)
  - Value
  - Applicability (global, vendor_specific, category_specific)
  - Vendor ID (nullable, if vendor-specific)
  - Category ID (nullable, if category-specific)
  - Minimum order value
  - Maximum discount (optional)
  - Usage limit (per user, total)
  - Valid from/to dates
  - Is active flag
  - Created/updated timestamps

- **Business Rules**:
  - Validate promo code on checkout
  - Check eligibility (minimum order value, user type, geography)
  - Apply discount calculation
  - Track usage (per user and total)
  - Expire after validity period
  - One promo per order

- **Endpoints**:
  - `POST /api/admin/promotions` - Create promotion
  - `GET /api/admin/promotions` - List promotions
  - `GET /api/admin/promotions/:id` - Get promotion details
  - `PUT /api/admin/promotions/:id` - Update promotion
  - `PUT /api/admin/promotions/:id/activate` - Activate/deactivate
  - `DELETE /api/admin/promotions/:id` - Delete promotion
  - `POST /api/promotions/validate` - Validate promo code (public)
  - `GET /api/promotions/available` - Get available promotions (public)

### 5.2 Promotion Application
- Apply during checkout
- Calculate discount amount
- Update order total
- Track redemption

---

## 6. Dispute Management Workflow

### 6.1 Dispute System (`FR-ADMIN-047` to `FR-ADMIN-052`)
- **Data Model**:
  - Dispute ID
  - Order ID (foreign key)
  - Raised by (user ID, role)
  - Dispute type (delivery_issue, product_quality, payment, other)
  - Description
  - Attachments (photos, receipts)
  - Status (new, in_review, awaiting_customer, awaiting_vendor, resolved, escalated)
  - Resolution outcome
  - Refund amount (if applicable)
  - Penalties applied
  - Assigned admin ID
  - SLA deadline
  - Created/updated timestamps

- **Business Rules**:
  - Customers, vendors, riders can raise disputes
  - Auto-assign to support admin
  - SLA tracking (e.g., 48 hours to first response)
  - Escalation rules
  - Refund processing (if approved)
  - Penalty application (if applicable)

- **Endpoints**:
  - `POST /api/disputes` - Create dispute
  - `GET /api/disputes` - List disputes (role-based)
  - `GET /api/disputes/:id` - Get dispute details
  - `PUT /api/disputes/:id/status` - Update status
  - `POST /api/disputes/:id/comments` - Add comment
  - `POST /api/admin/disputes/:id/resolve` - Resolve dispute
  - `POST /api/admin/disputes/:id/refund` - Approve refund
  - `POST /api/admin/disputes/:id/penalty` - Apply penalty

### 6.2 Dispute Resolution Workflow
1. Dispute created → Status: new
2. Admin reviews → Status: in_review
3. Admin contacts parties → Status: awaiting_customer/vendor
4. Resolution decision → Status: resolved
5. Refund/penalty applied
6. Case closed

---

## 7. Real-Time Updates (WebSockets)

### 7.1 WebSocket Infrastructure
- WebSocket server setup
- Connection management
- Room/channel system
- Message broadcasting

### 7.2 Real-Time Events
- **Order Status Updates**:
  - Order created
  - Status changed
  - Rider assigned
  - Delivery milestones

- **Delivery Request**:
  - New request to rider
  - Request accepted/declined
  - Request expired

- **Vendor Order Alerts**:
  - New order received
  - Order status updates

- **Customer Order Tracking**:
  - Order status changes
  - Rider assignment
  - Delivery updates

- **Endpoints/Events**:
  - `WS /ws/orders/:orderId` - Subscribe to order updates
  - `WS /ws/riders/:riderId` - Subscribe to rider updates
  - `WS /ws/vendors/:vendorId` - Subscribe to vendor updates
  - `WS /ws/customers/:customerId` - Subscribe to customer updates

### 7.3 WebSocket Message Format
```json
{
  "event": "order.status.updated",
  "data": {
    "orderId": "123",
    "status": "RIDER_ASSIGNED",
    "timestamp": "2024-01-01T12:00:00Z"
  }
}
```

---

## 8. Availability Management

### 8.1 Rider Availability (`FR-RIDER-007` to `FR-RIDER-014`)
- **Data Model**:
  - Rider ID (foreign key)
  - Is online flag
  - Current location (latitude, longitude)
  - Last location update timestamp
  - Current status (available, on_delivery, offline)
  - Max concurrent deliveries
  - Current delivery count

- **Business Rules**:
  - Rider toggles online/offline
  - Track GPS location when online
  - Update location periodically (e.g., every 30 seconds)
  - Auto-offline after inactivity
  - Auto-offline after max deliveries reached
  - Block assignment if at capacity

- **Endpoints**:
  - `PUT /api/riders/availability/online` - Go online
  - `PUT /api/riders/availability/offline` - Go offline
  - `POST /api/riders/location` - Update location
  - `GET /api/riders/:id/availability` - Get availability status

### 8.2 Vendor Availability (`FR-VEND-008` to `FR-VEND-014`)
- **Data Model**:
  - Vendor ID (foreign key)
  - Is online flag
  - Operating status (open, closed, busy)
  - Current order count
  - Max concurrent orders

- **Business Rules**:
  - Toggle online/offline
  - Check operating hours
  - Auto-offline if at max orders
  - Block new orders if offline or at capacity

- **Endpoints**:
  - `PUT /api/vendors/availability/online` - Go online
  - `PUT /api/vendors/availability/offline` - Go offline
  - `GET /api/vendors/:id/availability` - Get availability

---

## 9. Performance Metrics Calculation

### 9.1 Rider Performance (`FR-RIDER-013`, `FR-RIDER-014`)
- **Metrics**:
  - Acceptance rate (accepted / total requests)
  - Cancellation rate (cancelled / accepted)
  - On-time delivery rate (on-time / total deliveries)
  - Average delivery time
  - Customer rating (average)
  - Total deliveries
  - Total earnings

- **Endpoints**:
  - `GET /api/riders/:id/performance` - Get performance metrics
  - `GET /api/riders/:id/performance?period=week` - Filter by period

### 9.2 Vendor Performance
- **Metrics**:
  - Order acceptance rate
  - Average preparation time
  - Cancellation rate
  - Customer rating (average)
  - Total orders
  - Total revenue

- **Endpoints**:
  - `GET /api/vendors/:id/performance` - Get performance metrics

### 9.3 Performance Tracking
- Calculate metrics on order completion
- Store historical metrics
- Update in real-time

---

## 10. Automated Weekly Payout Scheduling (Logic)

### 10.1 Payout Schedule Configuration
- **Data Model**:
  - Schedule ID
  - Payout day (e.g., Monday)
  - Payout time (e.g., 09:00)
  - Minimum threshold
  - Payment method
  - Is active flag

- **Business Rules**:
  - Configure payout schedule (day, time)
  - Set minimum threshold
  - Holiday exceptions
  - Timezone handling

- **Endpoints**:
  - `GET /api/admin/payout-schedule` - Get schedule
  - `PUT /api/admin/payout-schedule` - Update schedule

### 10.2 Payout Calculation Logic
- Calculate available balance for each vendor/rider
- Filter by minimum threshold
- Group by payment method
- Generate payout batch
- Create payout records (status: pending)
- Note: Actual payment processing in Iteration 4

- **Endpoints**:
  - `POST /api/admin/payouts/calculate` - Calculate payouts (manual trigger)
  - `GET /api/admin/payouts/pending` - Get pending payouts

---

## 11. Order Cancellation Workflows

### 11.1 Cancellation Rules
- **Customer Cancellation**:
  - Allowed before vendor acceptance
  - After vendor acceptance: route to support/dispute

- **Vendor Cancellation**:
  - Allowed before preparation starts
  - After preparation: may require admin approval

- **Rider Cancellation**:
  - Allowed before pickup
  - After pickup: requires admin intervention

- **Admin Cancellation**:
  - Can cancel at any stage
  - Automatic refund processing

### 11.2 Cancellation Endpoints
- `POST /api/orders/:id/cancel` - Cancel order (role-based rules)
- `POST /api/admin/orders/:id/cancel` - Admin cancel
- `GET /api/orders/:id/cancellation-policy` - Get cancellation policy

### 11.3 Refund Logic
- Calculate refund amount
- Determine refund method
- Create refund record
- Update order status
- Note: Actual refund processing in Iteration 4

---

## 12. SLA Tracking & Alerts

### 12.1 SLA Definitions
- **Order SLA**:
  - Vendor acceptance time (e.g., 5 minutes)
  - Preparation time (vendor-set)
  - Pickup time (after ready)
  - Delivery time (after pickup)

- **Dispute SLA**:
  - First response time (e.g., 48 hours)
  - Resolution time (e.g., 7 days)

### 12.2 SLA Tracking
- Track SLA timers for each order
- Calculate remaining time
- Flag breaches
- Generate alerts

### 12.3 SLA Alerts
- Alert support on SLA breach
- Notify relevant parties
- Escalate if needed

- **Endpoints**:
  - `GET /api/orders/:id/sla` - Get SLA status
  - `GET /api/admin/sla/alerts` - Get SLA breach alerts

---

## Dependencies

### Required from Previous Iterations
- Iteration 1: User management, products, orders
- Iteration 2: Order creation, search, verification

### New Dependencies
- WebSocket library (Socket.io, ws)
- Task scheduler (node-cron, Bull)
- Algorithm libraries (for route optimization)
- Real-time database updates

---

## Success Criteria

- [ ] Bargaining system allows offers, counter-offers, and acceptance
- [ ] Multi-stop batching groups orders and optimizes routes
- [ ] Order assignment algorithm matches riders to orders
- [ ] Earnings are calculated accurately for riders and vendors
- [ ] Promotions can be created and applied to orders
- [ ] Disputes can be raised and resolved through workflow
- [ ] Real-time updates work via WebSockets
- [ ] Availability management tracks rider/vendor status
- [ ] Performance metrics are calculated and stored
- [ ] Payout scheduling logic is configured
- [ ] Order cancellation follows proper workflows
- [ ] SLA tracking monitors and alerts on breaches

---

## Notes

- Complex algorithms may need optimization
- Real-time features require WebSocket infrastructure
- Earnings calculations must be accurate and auditable
- Route optimization can start simple (nearest neighbor) and improve later
- Payout logic is implemented, but actual payment processing is in Iteration 4

