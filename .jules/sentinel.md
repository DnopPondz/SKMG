
## 2024-06-05 - Pattern: Direct req.json() ingestion into Mongoose Queries
**Vulnerability:** Widespread use of `await req.json()` payloads directly fed into Mongoose functions (e.g. `Product.findOne({ sku })` or `Product.create(...)`). This introduces NoSQL Injection and Mass Assignment vulnerabilities across the Next.js API routes.
**Learning:** The codebase assumes client input is well-formed. Because `req.json()` returns an `any` type (or an unstructured object), attackers can pass objects (like `{ "$ne": null }`) instead of strings to bypass simple equality checks in Mongoose.
**Prevention:** Always validate and safely extract expected fields from `req.json()` using Zod schemas (`safeParse`) before passing them to Mongoose models. Do not spread `...req.json()` directly into database operations.
