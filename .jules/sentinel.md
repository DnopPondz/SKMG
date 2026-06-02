## 2026-06-02 - [Sentinel] Add input validation to /api/products/add
**Vulnerability:** Mass assignment, NoSQL injection, and data leakage via stack traces in error messages.
**Learning:** Passing raw req.json() to Mongoose and returning raw error messages exposed internal structures.
**Prevention:** Use Zod for strict input validation, only pass parsed data to models, and return generic error responses.
