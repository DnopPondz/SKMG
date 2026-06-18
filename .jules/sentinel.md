## 2024-05-24 - Mass Assignment and NoSQL Injection Risk in Product Creation
**Vulnerability:** Unvalidated `req.json()` payloads were passed directly to `Product.create()` in Next.js App Router API endpoints (`src/app/api/products/add/route.ts`).
**Learning:** This introduces critical mass assignment and NoSQL injection risks. Next.js does not automatically parse and validate the body request schema.
**Prevention:** Always use Zod `safeParse()` to validate incoming API payload. Pass only the parsed and validated `data` object to database create/query operations, and do not leak internal stack/error message to client.
