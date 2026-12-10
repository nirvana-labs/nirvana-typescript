// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../../core/resource';
import * as Shared from '../shared';
import { APIPromise } from '../../core/api-promise';
import { Cursor, type CursorParams, PagePromise } from '../../core/pagination';
import { RequestOptions } from '../../internal/request-options';
import { path } from '../../internal/utils/path';

export class Requests extends APIResource {
  /**
   * Ask Nirvana Labs for higher quota limits in one region. Each limit asked for
   * must be above the current limit. An organization can have one request per region
   * waiting for review.
   *
   * @example
   * ```ts
   * const quotaRequest = await client.quotas.requests.create({
   *   limits: [{ dimension: 'compute_vcpu', limit: 128 }],
   *   region: 'us-sva-2',
   * });
   * ```
   */
  create(body: RequestCreateParams, options?: RequestOptions): APIPromise<QuotaRequest> {
    return this._client.post('/v1/quotas/requests', { body, ...options });
  }

  /**
   * Get one of the organization's requests for higher quota limits.
   *
   * @example
   * ```ts
   * const quotaRequest = await client.quotas.requests.get(
   *   '123e4567-e89b-12d3-a456-426614174000',
   * );
   * ```
   */
  get(requestID: string, options?: RequestOptions): APIPromise<QuotaRequest> {
    return this._client.get(path`/v1/quotas/requests/${requestID}`, options);
  }

  /**
   * List the organization's requests for higher quota limits, newest first.
   *
   * @example
   * ```ts
   * // Automatically fetches more pages as needed.
   * for await (const quotaRequest of client.quotas.requests.list()) {
   *   // ...
   * }
   * ```
   */
  list(
    query: RequestListParams | null | undefined = {},
    options?: RequestOptions,
  ): PagePromise<QuotaRequestsCursor, QuotaRequest> {
    return this._client.getAPIList('/v1/quotas/requests', Cursor<QuotaRequest>, { query, ...options });
  }

  /**
   * Withdraw a request for higher quota limits that is waiting for review. Canceling
   * a canceled request returns it unchanged. A request Nirvana Labs already approved
   * or rejected can't be canceled.
   *
   * @example
   * ```ts
   * const quotaRequest = await client.quotas.requests.cancel(
   *   '123e4567-e89b-12d3-a456-426614174000',
   * );
   * ```
   */
  cancel(requestID: string, options?: RequestOptions): APIPromise<QuotaRequest> {
    return this._client.post(path`/v1/quotas/requests/${requestID}/cancel`, options);
  }
}

export type QuotaRequestsCursor = Cursor<QuotaRequest>;

/**
 * Request for higher quota limits in one region, filed for Nirvana Labs to review.
 */
export interface QuotaRequest {
  /**
   * Unique identifier for the quota request.
   */
  id: string;

  /**
   * Limits set when the request was approved. They can be lower than those asked
   * for, and a dimension left out was not raised. Null unless the status is
   * "applied".
   */
  approved_limits: Array<QuotaRequestLimit> | null;

  /**
   * When the request was filed.
   */
  created_at: string;

  /**
   * When Nirvana Labs approved or rejected the request. Null while it is pending, or
   * when it was canceled.
   */
  decided_at: string | null;

  /**
   * What Nirvana Labs said about the decision. Null when there is no note.
   */
  decision_note: string | null;

  /**
   * Limits asked for.
   */
  limits: Array<QuotaRequestLimit>;

  /**
   * Region the resource is in.
   */
  region: Shared.RegionName;

  /**
   * "pending" while Nirvana Labs reviews the request. "applied" once it was approved
   * and the new limits are in force, "rejected" when it was turned down, and
   * "canceled" when the organization withdrew it. Every status but "pending" is
   * final.
   */
  status: 'pending' | 'applied' | 'rejected' | 'canceled';

  /**
   * When the request last changed.
   */
  updated_at: string;
}

/**
 * Limit asked for one quota dimension.
 */
export interface QuotaRequestLimit {
  /**
   * Quota dimension, named after the quota response's field: compute_vcpu is
   * compute.vcpu, storage_object_gb is storage.object_storage, sandbox_vms is
   * sandboxes.vms, storage_volume_snapshots is storage.volume_snapshots.
   */
  dimension:
    | 'compute_vcpu'
    | 'compute_memory_gb'
    | 'networking_public_ips'
    | 'networking_vpcs'
    | 'nks_node_pool_vcpu'
    | 'nks_node_pool_memory_gb'
    | 'nks_public_ips'
    | 'nks_clusters'
    | 'storage_abs_gb'
    | 'storage_object_gb'
    | 'sandbox_clusters'
    | 'sandbox_vcpu'
    | 'sandbox_memory_gb'
    | 'sandbox_vms'
    | 'storage_volume_snapshots';

  /**
   * Limit asked for.
   */
  limit: number;
}

export interface QuotaRequestList {
  items: Array<QuotaRequest>;

  /**
   * Pagination response details.
   */
  pagination: Shared.Pagination;
}

export interface RequestCreateParams {
  /**
   * Limits asked for, at most one per dimension. Each must be above the current
   * limit.
   */
  limits: Array<QuotaRequestLimit>;

  /**
   * Region the resource is in.
   */
  region: Shared.RegionName;
}

export interface RequestListParams extends CursorParams {
  /**
   * Filter by region
   */
  region?: string;

  /**
   * Comma-separated sort terms in precedence order, each field:asc or field:desc.
   * Fields: created_at, updated_at
   */
  sort?: string;

  /**
   * Filter by status
   */
  status?: 'pending' | 'applied' | 'rejected' | 'canceled';
}

export declare namespace Requests {
  export {
    type QuotaRequest as QuotaRequest,
    type QuotaRequestLimit as QuotaRequestLimit,
    type QuotaRequestList as QuotaRequestList,
    type QuotaRequestsCursor as QuotaRequestsCursor,
    type RequestCreateParams as RequestCreateParams,
    type RequestListParams as RequestListParams,
  };
}
