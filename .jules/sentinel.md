## 2025-02-28 - [Mass Assignment & NoSQL Injection in API routes]
**Vulnerability:** Passing `req.json()` payloads directly into Mongoose model creation (e.g., `Product.create(data)`).
**Learning:** This pattern exposes the application to Mass Assignment and NoSQL Injection because unvalidated user input is passed directly to the database layer without sanitization or schema validation.
**Prevention:** Always validate and parse incoming request bodies using Zod schemas (`safeParse()`) and use the resulting validated object (`result.data`) instead of the raw payload. Ensure catch blocks return generic error messages instead of raw error messages to prevent info leaks.
