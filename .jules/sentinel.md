
## 2024-06-01 - Input Validation and Secure Error Handling in API Route
**Vulnerability:** Found unvalidated input being directly passed to `Product.create()` (Mass Assignment/NoSQL Injection risk) and internal error messages being exposed in the `catch` block in `src/app/api/products/add/route.ts`.
**Learning:** Next.js App Router API endpoints directly processing `req.json()` must defensively parse the input to avoid polluting database models. Also, TypeScript `catch (error: any)` leaking `error.message` fails to fail securely.
**Prevention:** Always use Zod schema validation (e.g., `productSchema.safeParse(body)`) to sanitize inputs before DB queries, and return generic HTTP 500 error messages instead of raw error exceptions.
