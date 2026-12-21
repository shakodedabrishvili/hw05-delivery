# Delivery Fee Calculator (`delivery.js`)

## Test Cases & Terminal Output

1. **Member** (`orderTotal = 30`, `distanceKm = 8`, `isMember = true`):
   `Order total: $30, Distance: 8km, Member: true -> Free delivery: true, Delivery fee: $0.`

2. **Large Order** (`orderTotal = 60`, `distanceKm = 12`, `isMember = false`):
   `Order total: $60, Distance: 12km, Member: false -> Free delivery: true, Delivery fee: $0.`

3. **Small Order Far Away** (`orderTotal = 25`, `distanceKm = 10`, `isMember = false`):
   `Order total: $25, Distance: 10km, Member: false -> Free delivery: false, Delivery fee: $8.`

## Error Encountered & Fix

- **Error Type:** `TypeError: Assignment to constant variable.`
- **What happened & how I fixed it:** Initially, I declared `const deliveryFee = ...` and tried to reassign it to `0` inside the `if` block. JavaScript threw a `TypeError` because `const` variables cannot be reassigned. I fixed it by changing `const` to `let deliveryFee`.

