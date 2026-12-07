// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../../core/resource';
import * as Shared from '../shared';
import { APIPromise } from '../../core/api-promise';
import { RequestOptions } from '../../internal/request-options';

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
}

/**
 * Request for higher quota limits in one region, filed for Nirvana Labs to review.
 */
export interface QuotaRequest {
  /**
   * Unique identifier for the quota request.
   */
  id: string;

  /**
   * When the request was filed.
   */
  created_at: string;

  /**
   * Limits asked for.
   */
  limits: Array<QuotaRequestLimit>;

  /**
   * Region the resource is in.
   */
  region: Shared.RegionName;
}

/**
 * Limit asked for one quota dimension.
 */
export interface QuotaRequestLimit {
  /**
   * Quota dimension, named after the quota response's field: compute_vcpu is
   * compute.vcpu, storage_object_gb is storage.object_storage, sandbox_vms is
   * sandboxes.vms.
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
    | 'sandbox_vms';

  /**
   * Limit asked for.
   */
  limit: number;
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

export declare namespace Requests {
  export {
    type QuotaRequest as QuotaRequest,
    type QuotaRequestLimit as QuotaRequestLimit,
    type RequestCreateParams as RequestCreateParams,
  };
}
