# Claim Status Feature - Visual Guide

## Admin Interface - Shipping Tab

### What You'll See

The Shipping tab now has an additional column for "Claim Status":

```
┌─────────────────────────────────────────────────────────────────────────────┐
│ SHIPPING QUEUE                                                              │
│ Track item status and add tracking numbers for paid claims.                 │
├─────────────────────────────────────────────────────────────────────────────┤
│ Joiner | Group order | Amount | Claim Status | Tracking | Status | Actions │
├─────────────────────────────────────────────────────────────────────────────┤
│ @liv   │ SKZOO      │ $42.00 │ ┌─────────────────┐ │ Not added│ Paid   │...│
│        │            │        │ │ -- Select --    │ │          │        │   │
│        │            │        │ │ Secured         │ │          │        │   │
│        │            │        │ │ In transit      │ │          │        │   │
│        │            │        │ │ (from GOM)      │ │          │        │   │
│        │            │        │ │ With me         │ │          │        │   │
│        │            │        │ │ In transit      │ │          │        │   │
│        │            │        │ │ (to End user)   │ │          │        │   │
│        │            │        │ └─────────────────┘ │          │        │   │
├─────────────────────────────────────────────────────────────────────────────┤
│ @jin   │ ATE Album  │ $31.50 │ ┌─────────────────┐ │ Not added│ Paid   │...│
│        │            │        │ │ In transit ▼    │ │          │        │   │
│        │            │        │ │ (to End user)   │ │          │        │   │
│        │            │        │ └─────────────────┘ │          │        │   │
└─────────────────────────────────────────────────────────────────────────────┘
```

### How to Use

1. **Locate the order** you want to update in the Shipping queue
2. **Click the dropdown** in the "Claim Status" column
3. **Select a status** from the available options:
   - `Secured` - Order items are secured/confirmed
   - `In transit (from GOM)` - Items coming from the organizer
   - `With me` - Items currently with organizer
   - `In transit (to End user)` - Items on the way to customer
4. **Status saves automatically** when you select
5. **Toast notification** appears confirming the update

---

## Customer View - My Orders

### What Customers See

When a customer logs in and views their orders, they'll see the status badge:

```
┌─────────────────────────────────────────────────────────────────┐
│ YOUR PRIVATE VIEW - My Orders                                   │
│                                                                 │
│ @livskz                                                         │
│ 1 active claim · $0.00 unpaid · $0.00 credit                   │
│                                                                 │
│ ACTIVE CLAIMS                                                   │
│ Your order trail                                                │
│                                                                 │
│ ┌──────────────────────────────────────────────────────────┐  │
│ │ Merch   SKZOO 10cm Plush                                 │  │
│ │ Wolf Chan × 1                                             │  │
│ │                                                           │  │
│ │        Paid  SECURED  $42.00                             │  │
│ │        Due 4 Nov                                          │  │
│ └──────────────────────────────────────────────────────────┘  │
│                                                                 │
│ ┌──────────────────────────────────────────────────────────┐  │
│ │ Album   ATE Album Vol. 2                                 │  │
│ │ Felix × 1                                                 │  │
│ │                                                           │  │
│ │        Paid  IN TRANSIT (TO END USER)  $31.50            │  │
│ │        Due 6 Nov                                          │  │
│ │        NZ Post · 1234567890                              │  │
│ └──────────────────────────────────────────────────────────┘  │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
```

### Status Badge Colors

- **Orange/Tan badge** - Displays the claim status text
- **Green badge** - Shows the payment status (Paid, Pending, etc.)
- **Gray badge** - Shows the order status (Closed if applicable)

---

## Status Flow Timeline

### Example Customer Journey

```
Customer Places Order
         ↓
Admin Marks Payment as "Paid" (Payments tab)
         ↓
Customer sees status badge appears on their order
         ↓
         ├─→ Status: "Secured" - Items confirmed/locked in
         │
         ├─→ Status: "In transit (from GOM)" - Waiting to receive from vendor
         │
         ├─→ Status: "With me" - Admin has received items
         │   │
         │   └─→ Customer sees tracking number added
         │
         └─→ Status: "In transit (to End user)" - On the way to customer
             │
             └─→ Customer sees tracking link they can click
                 │
                 └─→ Status changes to "Shipped" once delivered
```

---

## Admin Tips & Tricks

### Bulk Updates
- When multiple claims are combined (shown as "X claims combined"), 
  updating the status updates the first claim's status
- Each individual claim gets its own status

### Workflow Best Practice

1. **When you receive items from vendor:**
   - Set status to "In transit (from GOM)" or "With me"

2. **When you have items ready to ship:**
   - Set status to "With me"
   - Add tracking number (using "Add tracking" button)
   - Change status to "In transit (to End user)"

3. **When marking delivered:**
   - Click "Mark delivered" to transition status
   - Status automatically becomes "Shipped"

### Search & Filter
- Status appears in search data
- Search by customer name, order name, or tracking number
- Filtering by status is not yet available (future enhancement)

---

## Status Change Timeline View

The status badges help customers understand where their order is:

```
Order Paid → Secured → With Organizer → In Transit → Delivered

Each status is communicated via the claim status badge
```

---

## Troubleshooting

### Status dropdown not appearing?
- Make sure you're in the **Shipping** tab (not Payments)
- Claim must have status "Paid", "Ready", or "Shipped" to appear in queue

### Status didn't save?
- Look for the toast notification confirmation
- If not seen, check browser console for errors
- Ensure you're logged into admin mode

### Customer can't see the status?
- Confirm admin saved the status (toast notification)
- Ask customer to refresh their "My orders" page
- If using Supabase, may take a few seconds to sync

---

## Examples

### Example 1: Order from K-town4u

```
ADMIN WORKFLOW:
1. Marked payment as "Paid"
2. Set status: "In transit (from GOM)" (waiting for vendor to ship)
3. 3 days later, received package
4. Set status: "With me"
5. Ready to ship to customer tomorrow
6. Add tracking number
7. Set status: "In transit (to End user)"

CUSTOMER SEES:
Order shows: Paid | IN TRANSIT (TO END USER) | $31.50
Plus: NZ Post · 1234567890 (clickable tracking link)
```

### Example 2: Local Merchandise

```
ADMIN WORKFLOW:
1. Marked payment as "Paid"
2. Have merch on hand already
3. Set status: "With me"
4. Pack and ship immediately
5. Add tracking
6. Set status: "In transit (to End user)"

CUSTOMER SEES:
Order shows: Paid | IN TRANSIT (TO END USER) | $42.00
Plus: Tracking link ready to click
```

