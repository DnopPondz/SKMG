## 2026-06-06 - [Mass Assignment & NoSQL Injection in Product Creation]
**Vulnerability:** The API endpoint `/api/products/add` was accepting unvalidated JSON payloads directly into Mongoose `create` operations, risking mass assignment and NoSQL injection.
**Learning:** Next.js App Router endpoints must explicitly validate and sanitize incoming payloads before passing them to database functions. The `any` typing on catch blocks was also exposing internal error messages to the client.
**Prevention:** Implement `zod` schemas for all API payloads, use `safeParse()`, and strictly extract `result.data`. Ensure catch blocks omit the error parameter or typecheck it properly while returning generic 500 error messages to prevent leakage.
