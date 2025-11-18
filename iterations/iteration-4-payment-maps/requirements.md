# Iteration 4: Payment & Maps Integration Requirements

## Overview
External service integrations for payment processing and mapping services. These features require integration with third-party APIs and careful handling of financial transactions and geospatial data.

## Focus
Payment gateway integration, payout processing, Google Maps API integration, geocoding, distance calculation, delivery zones, and route optimization.

---

## 1. Payment Gateway Integration

### 1.1 Payment Methods (`FR-PAY-001` to `FR-PAY-010`)
- **Supported Payment Methods**:
  - MTN Mobile Money (MoMo)
  - Orange Money
  - Credit/Debit Cards (via Stripe)

- **Payment Data Model**:
  - Payment ID
  - Order ID (foreign key)
  - Customer ID (foreign key)
  - Payment method (momo, orange_money, card)
  - Payment provider
  - Amount
  - Currency (XAF default)
  - Status (pending, processing, completed, failed, refunded)
  - Transaction ID (from provider)
  - Provider response (JSON)
  - Payment token (for cards)
  - MoMo/Orange Money number
  - Created/updated timestamps

### 1.2 MTN Mobile Money Integration
- **API Integration**:
  - Initialize payment
  - Check payment status
  - Handle webhooks
  - Error handling and retries

- **Endpoints**:
  - `POST /api/payments/momo/initialize` - Initialize MoMo payment
  - `POST /api/payments/momo/verify` - Verify payment status
  - `POST /api/payments/momo/webhook` - Handle MoMo webhook

- **Payment Flow**:
  1. Customer initiates payment
  2. Request payment from MTN MoMo API
  3. Customer approves on mobile device
  4. Receive webhook confirmation
  5. Verify payment status
  6. Update order payment status

### 1.3 Orange Money Integration
- **API Integration**:
  - Initialize payment
  - Check payment status
  - Handle webhooks
  - Error handling and retries

- **Endpoints**:
  - `POST /api/payments/orange/initialize` - Initialize Orange Money payment
  - `POST /api/payments/orange/verify` - Verify payment status
  - `POST /api/payments/orange/webhook` - Handle Orange Money webhook

### 1.4 Stripe Card Integration
- **API Integration**:
  - Create payment intent
  - Handle card tokenization
  - Process payment
  - Handle webhooks
  - 3D Secure support

- **Endpoints**:
  - `POST /api/payments/stripe/create-intent` - Create payment intent
  - `POST /api/payments/stripe/confirm` - Confirm payment
  - `POST /api/payments/stripe/webhook` - Handle Stripe webhook

- **Security**:
  - PCI compliance considerations
  - Tokenization (never store card numbers)
  - Secure API key management

### 1.5 Payment Processing (`FR-CUST-025` to `FR-CUST-033`)
- **Payment Endpoints**:
  - `POST /api/orders/:orderId/payment` - Process payment
  - `GET /api/payments/:paymentId` - Get payment status
  - `POST /api/payments/:paymentId/retry` - Retry failed payment
  - `POST /api/payments/:paymentId/refund` - Process refund

- **Business Rules**:
  - Validate payment amount matches order total
  - Check payment method availability
  - Handle payment failures gracefully
  - Retry logic for transient failures
  - Update order status on successful payment

---

## 2. Payment Webhooks Handling

### 2.1 Webhook Infrastructure
- **Webhook Endpoints**:
  - `POST /api/webhooks/momo` - MTN MoMo webhook
  - `POST /api/webhooks/orange` - Orange Money webhook
  - `POST /api/webhooks/stripe` - Stripe webhook

- **Webhook Processing**:
  - Verify webhook signature
  - Parse webhook payload
  - Update payment status
  - Update order status
  - Handle duplicate webhooks (idempotency)
  - Log webhook events

### 2.2 Webhook Security
- Signature verification
- IP whitelisting (if possible)
- Idempotency keys
- Webhook event logging

---

## 3. Payout Processing (Automated Weekly Execution)

### 3.1 Payout Data Model (`FR-RIDER-032` to `FR-RIDER-040`, `FR-VEND-037` to `FR-VEND-047`)
- **Payout Model**:
  - Payout ID
  - User ID (foreign key)
  - User role (vendor, rider)
  - Amount
  - Fees
  - Net amount
  - Payment method (momo, orange_money)
  - Account number (MoMo/Orange Money number)
  - Account holder name
  - Status (pending, processing, completed, failed)
  - Transaction ID (from provider)
  - Provider response
  - Scheduled at timestamp
  - Processed at timestamp
  - Created/updated timestamps

### 3.2 Automated Weekly Payout Execution
- **Scheduler**:
  - Run on configured day/time (e.g., Monday 09:00)
  - Calculate payouts for all eligible users
  - Create payout records
  - Process payouts in batches
  - Handle failures and retries

- **Payout Calculation**:
  - Sum available earnings (not on-hold)
  - Check minimum threshold
  - Calculate fees
  - Group by payment method
  - Create payout batch

- **Endpoints**:
  - `POST /api/admin/payouts/process-weekly` - Trigger weekly payout (admin)
  - `GET /api/admin/payouts/pending` - Get pending payouts
  - `GET /api/admin/payouts/history` - Get payout history
  - `POST /api/admin/payouts/:id/retry` - Retry failed payout
  - `GET /api/vendors/payouts` - Get vendor payouts
  - `GET /api/riders/payouts` - Get rider payouts

### 3.3 MTN MoMo Payout Integration
- **API Integration**:
  - Transfer money to MoMo account
  - Check transfer status
  - Handle webhooks
  - Error handling

- **Endpoints**:
  - `POST /api/payouts/momo/transfer` - Transfer to MoMo
  - `POST /api/payouts/momo/status` - Check transfer status
  - `POST /api/payouts/momo/webhook` - Handle payout webhook

### 3.4 Orange Money Payout Integration
- **API Integration**:
  - Transfer money to Orange Money account
  - Check transfer status
  - Handle webhooks
  - Error handling

- **Endpoints**:
  - `POST /api/payouts/orange/transfer` - Transfer to Orange Money
  - `POST /api/payouts/orange/status` - Check transfer status
  - `POST /api/payouts/orange/webhook` - Handle payout webhook

### 3.5 Payout Status Tracking
- Real-time status updates
- Failure notifications
- Retry mechanism
- Audit trail

---

## 4. Refund Processing

### 4.1 Refund Data Model
- **Refund Model**:
  - Refund ID
  - Order ID (foreign key)
  - Payment ID (foreign key)
  - Amount
  - Reason
  - Status (pending, processing, completed, failed)
  - Transaction ID (from provider)
  - Processed at timestamp
  - Created/updated timestamps

### 4.2 Refund Processing
- **Business Rules**:
  - Refund to original payment method
  - Process refund through same provider
  - Update order status
  - Update earnings (deduct from vendor/rider)
  - Send refund confirmation

- **Endpoints**:
  - `POST /api/refunds` - Create refund
  - `POST /api/admin/refunds/:id/process` - Process refund
  - `GET /api/refunds/:id` - Get refund status
  - `GET /api/refunds?orderId=X` - Get refunds for order

---

## 5. Google Maps API Integration

### 5.1 Maps API Setup
- Google Maps API key configuration
- API quota management
- Error handling and rate limiting
- Cost monitoring

### 5.2 Geocoding (`FR-CUST-011` to `FR-CUST-016`)
- **Forward Geocoding** (Address → Coordinates):
  - Convert address to latitude/longitude
  - Validate address
  - Handle ambiguous addresses

- **Reverse Geocoding** (Coordinates → Address):
  - Convert coordinates to address
  - Get formatted address
  - Get address components

- **Endpoints**:
  - `POST /api/geocoding/forward` - Geocode address
  - `POST /api/geocoding/reverse` - Reverse geocode coordinates

### 5.3 Distance Calculation
- **Distance Matrix API**:
  - Calculate distance between points
  - Calculate travel time
  - Multiple origins/destinations
  - Different travel modes (driving, walking)

- **Business Logic**:
  - Calculate vendor to customer distance
  - Calculate rider to pickup distance
  - Estimate delivery time
  - Calculate delivery fee based on distance

- **Endpoints**:
  - `POST /api/maps/distance` - Calculate distance
  - `POST /api/maps/distance-matrix` - Calculate multiple distances

### 5.4 Route Optimization
- **Directions API**:
  - Get route between points
  - Optimize route for multiple stops
  - Get turn-by-turn directions
  - Get route alternatives

- **Business Logic**:
  - Optimize delivery route for multi-stop batches
  - Calculate total distance and time
  - Display route to rider
  - Update ETA based on route

- **Endpoints**:
  - `POST /api/maps/route` - Get route
  - `POST /api/maps/route/optimize` - Optimize multi-stop route

---

## 6. Delivery Zone Management

### 6.1 Zone Data Model
- **Zone Model**:
  - Zone ID
  - Zone name
  - Zone boundaries (polygon coordinates)
  - Center point (latitude, longitude)
  - Delivery fee base rate
  - Delivery fee per km
  - Estimated delivery time
  - Is active flag
  - Created/updated timestamps

### 6.2 Zone Operations (`FR-ADMIN-063` to `FR-ADMIN-070`)
- **Zone Management**:
  - Create zones with polygon boundaries
  - Edit zone boundaries
  - Set zone-specific pricing
  - Activate/deactivate zones
  - Map editor integration

- **Endpoints**:
  - `GET /api/zones` - List all zones
  - `GET /api/zones/:id` - Get zone details
  - `POST /api/admin/zones` - Create zone
  - `PUT /api/admin/zones/:id` - Update zone
  - `DELETE /api/admin/zones/:id` - Delete zone
  - `POST /api/zones/check` - Check if point is in zone

### 6.3 Zone Detection
- **Point-in-Polygon Algorithm**:
  - Check if address is in zone
  - Determine delivery zone for order
  - Filter vendors by zone
  - Filter riders by zone

- **Business Logic**:
  - Auto-detect zone for customer address
  - Validate vendor service area
  - Match riders to zones
  - Calculate zone-specific delivery fees

---

## 7. Geofencing

### 7.1 Geofence Operations
- **Geofence Model**:
  - Geofence ID
  - Name
  - Type (pickup, delivery, zone)
  - Center point
  - Radius (meters)
  - Polygon boundaries (optional)
  - Is active flag

### 7.2 Geofence Triggers
- **Rider Geofencing**:
  - Detect when rider enters pickup zone
  - Detect when rider enters delivery zone
  - Auto-update order status
  - Send notifications

- **Business Logic**:
  - Monitor rider location
  - Check geofence entry/exit
  - Trigger status updates
  - Validate delivery location

---

## 8. Map-Based Location Services

### 8.1 Vendor Location Services
- **Vendor Location**:
  - Store vendor coordinates
  - Display vendor on map
  - Calculate distance to customer
  - Filter vendors by proximity

- **Endpoints**:
  - `GET /api/vendors/:id/location` - Get vendor location
  - `PUT /api/vendors/location` - Update location
  - `GET /api/vendors/nearby?lat=X&lng=Y&radius=Z` - Find nearby vendors

### 8.2 Rider Location Tracking (`FR-REAL-001` to `FR-REAL-006`)
- **Location Updates**:
  - Receive rider location updates
  - Store current location
  - Track location history
  - Share location with customer (when on delivery)

- **Endpoints**:
  - `POST /api/riders/location` - Update location
  - `GET /api/riders/:id/location` - Get current location
  - `GET /api/riders/:id/location/history` - Get location history
  - `GET /api/orders/:orderId/rider-location` - Get rider location for order (customer)

### 8.3 Live Map Tracking
- **Real-Time Tracking**:
  - Stream rider location updates
  - Display on map for customer
  - Calculate ETA updates
  - Show route progress

- **WebSocket Events**:
  - `rider.location.updated` - Rider location update
  - `order.tracking.updated` - Order tracking update

---

## 9. Delivery Fee Calculation

### 9.1 Fee Calculation Logic
- **Components**:
  - Base delivery fee (zone-specific)
  - Distance-based fee (per km)
  - Surge multiplier (peak times)
  - Free delivery threshold

- **Calculation**:
  ```
  Base Fee = Zone base rate
  Distance Fee = Distance (km) × Rate per km
  Surge = Base Fee × Surge Multiplier (if applicable)
  Total = Base Fee + Distance Fee + Surge
  
  If order total >= Free delivery threshold:
    Total = 0
  ```

- **Endpoints**:
  - `POST /api/delivery-fee/calculate` - Calculate delivery fee
  - `GET /api/delivery-fee/free-threshold` - Get free delivery threshold

### 9.2 Fee Configuration
- Zone-based pricing
- Distance rates
- Surge multipliers
- Free delivery thresholds
- Admin configuration interface

---

## 10. Payment Security & Compliance

### 10.1 Security Measures
- **PCI Compliance** (for card payments):
  - Never store card numbers
  - Use tokenization
  - Secure API key storage
  - Encrypted communication

- **Payment Data Protection**:
  - Encrypt sensitive payment data
  - Secure webhook endpoints
  - Audit logging
  - Fraud detection (basic)

### 10.2 Payment Validation
- Amount validation
- Currency validation
- Payment method validation
- Duplicate payment prevention
- Idempotency keys

---

## 11. Payment Analytics

### 11.1 Payment Metrics
- **Metrics**:
  - Total payment volume
  - Payment method distribution
  - Payment success rate
  - Payment failure reasons
  - Average payment time
  - Refund rate

- **Endpoints**:
  - `GET /api/admin/analytics/payments` - Get payment analytics
  - `GET /api/admin/analytics/payments?period=week` - Filter by period

### 11.2 Payout Analytics
- **Metrics**:
  - Total payout volume
  - Payout success rate
  - Payout failure reasons
  - Average payout processing time

- **Endpoints**:
  - `GET /api/admin/analytics/payouts` - Get payout analytics

---

## Dependencies

### Required from Previous Iterations
- Iteration 1: User management, orders
- Iteration 2: Order creation
- Iteration 3: Earnings calculation, payout scheduling logic

### External Services
- MTN Mobile Money API
- Orange Money API
- Stripe API
- Google Maps API (Geocoding, Distance Matrix, Directions, Places)

### Required Libraries
- Payment gateway SDKs
- Google Maps client libraries
- Webhook verification libraries
- Geospatial libraries (for polygon calculations)

---

## Success Criteria

- [ ] Payment processing works for all three payment methods
- [ ] Webhooks are received and processed correctly
- [ ] Automated weekly payouts execute successfully
- [ ] Refunds are processed to original payment method
- [ ] Geocoding converts addresses to coordinates accurately
- [ ] Distance calculation works for delivery fee estimation
- [ ] Route optimization calculates efficient multi-stop routes
- [ ] Delivery zones are defined and point-in-polygon works
- [ ] Geofencing triggers status updates correctly
- [ ] Rider location tracking updates in real-time
- [ ] Delivery fees are calculated accurately
- [ ] Payment security measures are implemented

---

## Notes

- Payment integrations require API credentials and sandbox/testing environments
- Google Maps API has usage quotas and costs - monitor usage
- Webhook endpoints must be publicly accessible
- Payout processing should have retry logic and error handling
- Location updates should be throttled to avoid excessive API calls
- All financial transactions must be logged for audit purposes
- Consider rate limiting for Maps API to control costs

