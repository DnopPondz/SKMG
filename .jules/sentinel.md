## 2026-06-05 - [Mass Assignment Risk in Product Creation]
**Vulnerability:** Mass assignment in `POST /api/products/add` via direct use of `req.json()` payload in `Product.create()`.
**Learning:** Raw JSON from the client was passed directly into Mongoose creation methods. This is an unsafe practice because attackers can inject unintended fields that the schema might accidentally accept or misinterpret. The catch block also leaked the exact Mongoose error message.
**Prevention:** Use Zod schemas and `safeParse` to strictly validate and strip unknown fields before passing data to Mongoose. Also, omit the error parameter in catch blocks to return generic 500 errors instead of leaking internal state.
