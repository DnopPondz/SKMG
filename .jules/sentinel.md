## 2024-06-19 - [Mass Assignment and Error Leakage]
**Vulnerability:** Unvalidated user input from `req.json()` was passed directly into `Product.create()` and the `catch` block returned the raw `error.message`.
**Learning:** Passing unvalidated JSON payloads directly into Mongoose operations in Next.js App Router exposes the application to mass assignment and NoSQL injection.
**Prevention:** Use Zod schemas with `safeParse()` to validate input and use the strongly typed `data` object. Ensure catch blocks return generic errors (e.g. "Internal server error") rather than exposing underlying implementation details via raw messages or stack traces.
