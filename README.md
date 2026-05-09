# Coding Interview Assessment Solutions

This repository contains solutions for all four tasks (A, B, C, Frontend) of the coding interview assessment.

---

## Repository Structure

```
.
├── A/                  # Task A — Mystic Waves (Python)
│   └── task_a.py
├── B/                  # Task B — CargoCraft Fleet (Python)
│   └── task_b.py
├── C/                  # Task C — Xero API Questions (Markdown)
│   └── task_c.md
├── frontend/           # Frontend Task — E-commerce PDP (React + TypeScript)
│   ├── src/
│   │   ├── api/        # Mock API layer
│   │   ├── components/ # UI components
│   │   ├── data/       # Local JSON product data
│   │   ├── hooks/      # Custom React hooks
│   │   └── types/      # TypeScript type definitions
│   ├── index.html
│   ├── package.json
│   ├── tsconfig.json
│   └── vite.config.ts
└── README.md
```

---

## Task A — Mystic Waves

### Problem

Given `x` and `n`, compute the sum of an alternating sequence `x, -x, x, -x, ...` of length `n`.

### Solution

- If `n` is even: sum = 0 (all pairs cancel).
- If `n` is odd: sum = x (one unpaired x remains).

**Time complexity:** O(1) per test case.

### How to Run

```bash
cd A
python task_a.py < input.txt
```

Or pipe input directly:

```bash
echo "4
1 4
2 5
3 6
4 7" | python task_a.py
```

---

## Task B — CargoCraft Fleet

### Problem

Given total propulsion units `n`, find the minimum and maximum number of crafts that can be formed using Type A (4 units) and Type B (6 units).

### Solution

**Existence:** Solutions exist for all even `n >= 4`. Odd `n` or `n < 4` is impossible (output `-1`).

**Maximum crafts:** Use as many Type A (4-unit) crafts as possible.
- `n % 4 == 0` → `max = n // 4`
- `n % 4 == 2` → `max = (n - 2) // 4`

**Minimum crafts:** Use as many Type B (6-unit) crafts as possible.
- `n % 6 == 0` → `min = n // 6`
- `n % 6 == 2` → `min = (n + 4) // 6`
- `n % 6 == 4` → `min = (n + 2) // 6`

**Time complexity:** O(1) per test case. Handles `n` up to 10^18.

### How to Run

```bash
cd B
python task_b.py < input.txt
```

Example:

```bash
echo "4
4
7
24
998244353998244352" | python task_b.py
# Output:
# 1 1
# -1
# 4 6
# 166374058999707392 249561088499561088
```

---

## Task C — Xero API Questions

See [`C/task_c.md`](C/task_c.md) for detailed written answers covering:

- C1: Proving API connectivity via `/Connections`
- C2: Debugging when `/Invoices` fails after `/Connections` succeeds
- C3: Which endpoint to call for listing invoices
- C4: How to retrieve a single invoice by ID
- C5: Handling HTTP 429 (rate limiting) responses

---

## Frontend — Product Detail Page (PDP)

### Tech Stack

- **React 18** with **TypeScript**
- **Vite** for dev server and build
- **Vitest** + **React Testing Library** for unit tests
- Pure CSS (no external UI library)

### Features Implemented

1. **UI Display:** Product image, name, dynamic price, stock status, product description.
2. **2 Variant Dimensions:** Color (4 options) and Storage (3 options) with chip-style selectors.
3. **Variant Logic:**
   - Price and stock update when any variant dimension changes.
   - Options that would lead to out-of-stock combinations are disabled with visual feedback.
4. **Quantity Control:** Min 1, max = available stock. Resets to 1 on variant change.
5. **Add to Cart:** Success/error feedback messages. Cart badge in header updates live.
6. **State Handling:** Loading spinner, API error with retry button, out-of-stock indication.
7. **Bonus — TypeScript:** Strict mode, full type coverage for product models, API responses, and component props.
8. **Bonus — Unit Tests:** Component tests for `ProductInfo` covering rendering, variant selection, disabled states, and add-to-cart flow.
9. **Bonus — Analytics:** Console-logged `add_to_cart` event (ready to wire to a real analytics service).
10. **Bonus — Performance:** Lazy image loading (`loading="lazy"`), efficient state management with `useReducer` and `useMemo`.

### How to Run

```bash
# 1. Navigate to the frontend directory
cd frontend

# 2. Install dependencies
npm install

# 3. Start the dev server
npm run dev
```

The app opens at `http://localhost:3000`.

### Running Tests

```bash
npm test
```

### Assumptions

- The product data is mocked in [`src/data/product.json`](frontend/src/data/product.json) — in production this would come from a REST API.
- The Add-to-Cart API uses an in-memory counter simulating server-side cart state.
- Both mock APIs include random delays (300–1500 ms) and a 10% failure rate to demonstrate loading and error states.
- Product images use `placehold.co` as placeholder URLs.
