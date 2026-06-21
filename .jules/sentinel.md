## 2024-05-18 - [Fix Mass Assignment / NoSQL Injection in API Routes]
**Vulnerability:** The API endpoint `src/app/api/products/add/route.ts` passed raw unvalidated JSON from `req.json()` directly into Mongoose's `Product.create()` function.
**Learning:** This introduces a mass assignment and NoSQL injection risk since users can inject unexpected payload properties or MongoDB query operators directly into the database query.
**Prevention:** Always validate and parse incoming payload bodies utilizing a validation library such as Zod, and use the validated result data instead of raw payloads for database operations.
