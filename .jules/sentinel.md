## 2025-02-14 - Fix NoSQL Injection in Product Query
**Vulnerability:** Passing unvalidated `req.json()` properties directly into `Product.findOne({ sku })` in `src/app/api/stock/route.ts` creates a NoSQL injection risk. If an object payload like `{"$ne": null}` is sent as the `sku`, an attacker can modify arbitrary stock quantities.
**Learning:** Destructuring JSON payloads (`const { sku } = await req.json()`) does not prevent type spoofing in Next.js API routes when using Mongoose.
**Prevention:** Always validate and parse incoming API payloads using strict schema validation (e.g., Zod) before passing them to database queries, explicitly asserting primitive types.
