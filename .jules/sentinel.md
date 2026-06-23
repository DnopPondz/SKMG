## 2024-06-23 - Prevent Mass Assignment and NoSQL Injection via Unvalidated Input
**Vulnerability:** Passing `req.json()` directly into `Product.create()` and other Mongoose operations.
**Learning:** Next.js App Router API routes can directly parse raw requests into JSON, and passing this raw payload directly to Mongoose functions exposes the application to mass assignment (e.g. overwriting `quantity` or other restricted fields) or NoSQL injection attacks.
**Prevention:** Always use a validation library like `zod` to define a strict schema, `safeParse` the input, and only pass `parsedData.data` into Mongoose queries or creations.
