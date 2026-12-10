# Quotas

Types:

- <code><a href="./src/resources/quotas/quotas.ts">Quota</a></code>
- <code><a href="./src/resources/quotas/quotas.ts">QuotaCompute</a></code>
- <code><a href="./src/resources/quotas/quotas.ts">QuotaDimensionDetail</a></code>
- <code><a href="./src/resources/quotas/quotas.ts">QuotaList</a></code>
- <code><a href="./src/resources/quotas/quotas.ts">QuotaNetworking</a></code>
- <code><a href="./src/resources/quotas/quotas.ts">QuotaNKS</a></code>
- <code><a href="./src/resources/quotas/quotas.ts">QuotaStorage</a></code>

Methods:

- <code title="get /v1/quotas/{region}">client.quotas.<a href="./src/resources/quotas/quotas.ts">get</a>(region) -> Quota</code>
- <code title="get /v1/quotas">client.quotas.<a href="./src/resources/quotas/quotas.ts">list</a>({ ...params }) -> QuotasCursor</code>

## Requests

Types:

- <code><a href="./src/resources/quotas/requests.ts">QuotaRequest</a></code>
- <code><a href="./src/resources/quotas/requests.ts">QuotaRequestLimit</a></code>
- <code><a href="./src/resources/quotas/requests.ts">QuotaRequestList</a></code>

Methods:

- <code title="post /v1/quotas/requests">client.quotas.requests.<a href="./src/resources/quotas/requests.ts">create</a>({ ...params }) -> QuotaRequest</code>
- <code title="get /v1/quotas/requests/{request_id}">client.quotas.requests.<a href="./src/resources/quotas/requests.ts">get</a>(requestID) -> QuotaRequest</code>
- <code title="get /v1/quotas/requests">client.quotas.requests.<a href="./src/resources/quotas/requests.ts">list</a>({ ...params }) -> QuotaRequestsCursor</code>
- <code title="post /v1/quotas/requests/{request_id}/cancel">client.quotas.requests.<a href="./src/resources/quotas/requests.ts">cancel</a>(requestID) -> QuotaRequest</code>
