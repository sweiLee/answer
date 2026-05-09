# Task C — Xero API Questions

## C1. How would you prove that our Xero API connection is working before checking invoices?

I would call the **GET /Connections** endpoint first. This endpoint returns the list of authorised Xero organisations (tenants) that the current access token can interact with. A successful response confirms that:

- The OAuth 2.0 access token is valid and has not expired.
- The token has been granted by a Xero organisation.
- Network connectivity to the Xero API is functional.

If `/Connections` returns an empty array, the user needs to re-authorise the application. If it returns a list of tenants, the connection is healthy and we can proceed to call resource-specific endpoints using one of the returned `tenantId` values in the `Xero-tenant-id` header.

---

## C2. If /connections works but GET /Invoices fails, what would you check?

I would investigate the following, in order:

1. **OAuth scopes** — Verify the access token includes the `accounting.transactions` or `accounting.transactions.read` scope. Without it, the Invoices endpoint will return 403 Forbidden. The scopes granted are visible in the developer portal and are fixed at authorization time.

2. **Tenant ID** — Confirm the `Xero-tenant-id` header sent in the request matches one of the tenants returned by `/Connections`. Sending a wrong or missing tenant ID is a common cause of 403/404 errors.

3. **Request headers** — Check that the `Authorization: Bearer <token>` header is correctly formed, that `Accept: application/json` is present, and that the `Xero-tenant-id` header is set.

4. **URL and query parameters** — Verify the endpoint URL is `https://api.xero.com/api.xro/2.0/Invoices` and that any query parameters (e.g., `where`, `page`, `order`) are properly URL-encoded.

5. **Rate limiting** — Check the response status code. A 429 indicates we are being rate-limited (see C5). A 503 with a `Retry-After` header may indicate temporary server unavailability.

6. **Invoice permissions at the organisation level** — The Xero user who authorised the connection may not have the "Invoices — View" permission within their Xero organisation. This would cause a 403 even with correct scopes.

7. **Token expiry** — If the access token has expired, `/Connections` may have succeeded because it was called earlier with a cached result. Refresh the token and retry.

---

## C3. What endpoint would you call to check invoices?

I would call:

```
GET https://api.xero.com/api.xro/2.0/Invoices
```

This returns a paginated list of all invoices (both accounts receivable and accounts payable) for the specified tenant. Key optional query parameters include:

- `where` — filter by status, type, date, contact, etc.
- `order` — sort by field and direction.
- `page` — page number for pagination.
- `IDs` — comma-separated list of specific invoice IDs.

Example with filtering:

```
GET /api.xro/2.0/Invoices?where=Status=="AUTHORISED"&order=Date DESC&page=1
```

---

## C4. How would you check one specific invoice?

I would call the single-invoice retrieval endpoint with the invoice's unique identifier:

```
GET https://api.xero.com/api.xro/2.0/Invoices/{InvoiceID}
```

Where `{InvoiceID}` is a GUID like `243216c5-369e-4056-ac67-05388d1b3fe6`.

This returns the full invoice object including line items, payments, credit notes allocated, history, and attachments. It is more efficient than filtering the list endpoint by `IDs` when only one invoice is needed.

---

## C5. If the invoice API returns 429, how should the backend handle it?

A 429 (Too Many Requests) response means the Xero API rate limit has been hit. Xero enforces a limit of **60 requests per 60 seconds per organisation** (tenant). The backend should handle this gracefully:

1. **Read the `Retry-After` header** — Xero includes this header indicating the number of seconds to wait before retrying. If absent, default to a sensible fallback (e.g., 60 seconds).

2. **Exponential backoff with jitter** — Implement a retry strategy where the first retry waits 1 second, then 2, 4, 8, etc., up to a maximum cap (e.g., 60 seconds). Add randomised jitter to avoid thundering-herd problems when multiple clients hit the limit simultaneously.

3. **Retry limit** — Cap the number of retries (e.g., 3–5 attempts). If all retries fail, return a clear error to the caller indicating the API is temporarily unavailable, rather than silently dropping the request.

4. **Client-side rate limiting (recommended)** — Track the number of Xero API calls per tenant over a sliding 60-second window using an in-memory store (e.g., Redis) or a counter with TTL. Proactively throttle requests before they reach Xero's limit, and queue or delay outgoing calls when approaching the threshold. This is the preferred long-term approach.

5. **Queue mechanism** — For non-time-critical operations, place requests onto a work queue that drains at a controlled rate below the limit, so the caller gets an immediate "accepted" response and the work completes asynchronously.

6. **Log and monitor** — Log every 429 response with the tenant ID and endpoint so the team can identify which integrations are generating excessive traffic and adjust their polling intervals or batch sizes.

7. **User-facing communication** — If the request was initiated by a user action (e.g., a "Refresh Invoices" button), surface a friendly message: "Xero is temporarily busy. Your request will be retried automatically, or you can try again in a moment."
