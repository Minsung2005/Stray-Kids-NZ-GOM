# Claim Status Tracking Feature

## Overview

This feature allows admins to update the status of customer claims/orders in the admin shipping interface. The status is then displayed to customers when they view their orders.

## Status Options

Each claim can have one of four status values:

1. **Secured** - The order items have been secured/confirmed
2. **In transit (from GOM)** - Items are on the way from the Group Order organizer
3. **With me** - Items are currently with the organizer
4. **In transit (to End user)** - Items are on the way to the customer

## Admin Interface

### Where to Access

1. Log in to Admin Mode (password protected)
2. Navigate to the **Shipping** tab
3. Find the order you want to update

### How to Update Status

In the Shipping tab, each order row now includes a dropdown next to the customer's order. The dropdown shows:
- Current status (if set)
- All four available status options

Simply select the appropriate status from the dropdown, and it will be saved automatically with a confirmation message.

## Customer View

### Where Customers See It

When a customer logs in with their Instagram username and views their orders in the "My orders" section, they will see:

**Example Display:**
```
Group Order Name
Wolf Chan × 1
Secured  [Status Badge]  $42.00
```

The status appears as an orange badge next to the payment status pill.

## Technical Implementation

### Database Changes

Each claim object now includes a `claimStatus` field:

```javascript
{
  username: 'livskz',
  goId: 'skzoo',
  itemId: 'plush',
  selections: { 'Wolf Chan': 1 },
  amount: 42,
  status: 'Paid',
  claimStatus: 'Secured',  // NEW FIELD
  credit: 0
}
```

### Files Modified

1. **app.js**
   - Added `claimStatus` field to demo data
   - Added initialization of `claimStatus` in state setup
   - Updated admin shipping view to include status dropdown
   - Updated customer order view to display claim status badge
   - Added change event listener for status dropdown updates

2. **styles.css**
   - Added `.claim-status-badge` styling (orange badge)
   - Added `.claim-status-select` styling (dropdown selector)

## Features

✓ Dropdown selector in admin shipping interface
✓ Automatic save when status is changed
✓ Toast notification confirming status update
✓ Status persists to localStorage and Supabase (if connected)
✓ Customer can see the status in their order view
✓ All statuses sync to public API for customer viewing
✓ Null/empty status values are handled gracefully

## Usage Example

### Admin Workflow

1. Customer places order for SKZOO plush
2. Admin marks order as "Paid" in Payments tab
3. Admin goes to Shipping tab
4. Admin selects "Secured" from the dropdown next to customer's order
5. Toast notification appears: "Claim status updated"
6. Status is saved and immediately visible in customer view

### Customer Workflow

1. Customer logs into "My orders" with their Instagram username
2. Customer sees their claim:
   ```
   SKZOO 10cm Plush
   Wolf Chan × 1
   Paid  Secured  $42.00
   ```
3. Customer knows their order is secured and can track its status

## Backward Compatibility

- Existing claims without a `claimStatus` value default to `null`
- These are displayed as "Not set" in the admin dropdown
- The customer-facing status badge only appears if `claimStatus` has a value
- No existing functionality is affected

## Future Enhancements

Possible future improvements:
- Bulk update status for multiple orders
- Filter shipping queue by status
- Timeline/history view of status changes
- Automatic status updates (e.g., automatically mark as "In transit (to End user)" when tracking is added)
- Status change notifications to customers via Instagram DM or email

## Testing

All existing tests pass:
```
✔ 6 tests passed
✔ No breaking changes
✔ Backward compatible
```
