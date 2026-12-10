# Claim Status - Quick Reference

## 4 Status Options

| Status | Meaning | Use When |
|--------|---------|----------|
| **Secured** | Items confirmed/locked in | You've confirmed the items for the order |
| **In transit (from GOM)** | Coming from the vendor/organizer | Waiting for items to arrive from vendor |
| **With me** | Items currently in your possession | You have the items and are preparing to ship |
| **In transit (to End user)** | On the way to customer | Package shipped to customer with tracking |

## Where to Find It

**Admin Side:** Shipping tab → "Claim Status" column → Click dropdown to change

**Customer Side:** My Orders → Status badge appears next to the order

## Quick Start

1. Go to **Shipping** tab as admin
2. Find the order you want to update
3. Click the **dropdown** in the "Claim Status" column
4. **Select** the status that matches where the order is
5. **Status saves automatically** - look for notification
6. **Customer sees it immediately** when they refresh their orders

## Color Coding

```
Orange/Tan Badge = Claim Status (what you set)
Green Badge      = Payment Status (Paid, Pending, etc)
Gray Badge       = Order Status (Closed if ended)
```

## Examples

### K-town4u Album Order
- Status: "In transit (from GOM)" → Waiting for vendor
- Status: "With me" → Received, packing it
- Status: "In transit (to End user)" → Shipped with tracking

### Local Merch Order
- Status: "Secured" → Confirmed from stock
- Status: "With me" → Ready to pack
- Status: "In transit (to End user)" → Shipped with tracking

## What Customers See

```
Your Order: ATE Album
Paid  |  IN TRANSIT (TO END USER)  |  $31.50
Tracking: NZ Post · 1234567890 (clickable)
```

## Tips

- 🔄 Switching status only takes one click
- 📱 Customers see it immediately (after refresh)
- 📊 Helps track what stage each order is in
- 🔔 Notification confirms each change
- 💾 Saves to localStorage + Supabase automatically

## Status Flow

```
Secured → With Me → In Transit (to End User) → Delivered
         (optional)      ↓
               Add Tracking Number Here
```

---

**Still have questions?** See `CLAIM_STATUS_FEATURE.md` for detailed technical docs or `CLAIM_STATUS_VISUAL_GUIDE.md` for visual examples.
