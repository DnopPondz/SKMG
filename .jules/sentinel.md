
## 2024-05-18 - [Mass Assignment & Information Leakage in Next.js API Route]
**Vulnerability:** API routes were accepting unvalidated `req.json()` payloads and passing them directly into Mongoose operations (`Product.create`), introducing mass assignment risks. Additionally, catch blocks were passing `error.message` directly to the client response, risking the exposure of sensitive database schema or internal errors.
**Learning:** This codebase tends to use `req.json()` directly without validation in its Next.js API routes, and handles errors generically by returning the raw message.
**Prevention:** Always parse and validate incoming request payloads using `zod` schemas (`zodSchema.safeParse()`). Only use the validated `result.data` in database operations. Additionally, catch blocks must log errors internally and return a generic `500 Internal server error` message to the client to prevent information leakage.
