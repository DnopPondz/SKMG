## 2024-06-08 - Mass Assignment & NoSQL Injection via Unvalidated req.json()
**Vulnerability:** Unvalidated `req.json()` payloads were passed directly to `Product.create()` and `Product.findOne()`.
**Learning:** In Next.js App Router API Routes, directly passing `await req.json()` to Mongoose create/query methods exposes the application to mass assignment attacks and potential NoSQL injection vectors.
**Prevention:** Always use Zod's `safeParse()` to define and strictly validate expected inputs before passing data to Mongoose or the database.
