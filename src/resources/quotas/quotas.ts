// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../../core/resource';
import * as QuotasAPI from './quotas';
import * as Shared from '../shared';
import * as RequestsAPI from './requests';
import {
  QuotaRequest,
  QuotaRequestLimit,
  QuotaRequestList,
  QuotaRequestsCursor,
  RequestCreateParams,
  RequestListParams,
  Requests,
} from './requests';
import { APIPromise } from '../../core/api-promise';
import { Cursor, type CursorParams, PagePromise } from '../../core/pagination';
import { RequestOptions } from '../../internal/request-options';
import { path } from '../../internal/utils/path';

export class Quotas extends APIResource {
  requests: RequestsAPI.Requests = new RequestsAPI.Requests(this._client);

  /**
   * Get quota usage and limits for the current organization in a single region
   *
   * @example
   * ```ts
   * const quota = await client.quotas.get('us-sva-2');
   * ```
   */
  get(region: 'us-sva-2' | 'us-wdc-1', options?: RequestOptions): APIPromise<Quota> {
    return this._client.get(path`/v1/quotas/${region}`, options);
  }

  /**
   * List quota usage and limits for the current organization across all regions
   *
   * @example
   * ```ts
   * // Automatically fetches more pages as needed.
   * for await (const quota of client.quotas.list()) {
   *   // ...
   * }
   * ```
   */
  list(
    query: QuotaListParams | null | undefined = {},
    options?: RequestOptions,
  ): PagePromise<QuotasCursor, Quota> {
    return this._client.getAPIList('/v1/quotas', Cursor<Quota>, { query, ...options });
  }
}

export type QuotasCursor = Cursor<Quota>;

/**
 * Quota response.
 */
export interface Quota {
  /**
   * Compute quota.
   */
  compute: QuotaCompute;

  /**
   * Networking quota.
   */
  networking: QuotaNetworking;

  /**
   * NKS quota.
   */
  nks: QuotaNKS;

  /**
   * Region the resource is in.
   */
  region: Shared.RegionName;

  /**
   * Sandbox quota. clusters counts the organization's Agent Clusters in the region,
   * and vcpu and memory_gb count their nodes; Agent Sandboxes don't count toward
   * them. vms counts the organization's Agent Sandboxes in the region in every power
   * state.
   */
  sandboxes: Quota.Sandboxes;

  /**
   * Storage quota. object_storage is the data stored in the organization's buckets
   * in the region, in GB (10^9 bytes), rounded up per project. It is measured
   * periodically, so it can trail recent writes by several minutes and can exceed
   * the limit. New buckets cannot be created once used reaches the limit; a limit of
   * 0 means object storage is not available to the organization in the region.
   * volume_snapshots counts the organization's volume snapshots in the region, in
   * every status.
   */
  storage: QuotaStorage;
}

export namespace Quota {
  /**
   * Sandbox quota. clusters counts the organization's Agent Clusters in the region,
   * and vcpu and memory_gb count their nodes; Agent Sandboxes don't count toward
   * them. vms counts the organization's Agent Sandboxes in the region in every power
   * state.
   */
  export interface Sandboxes {
    /**
     * Quota dimension detail.
     */
    clusters: QuotasAPI.QuotaDimensionDetail;

    /**
     * Quota dimension detail.
     */
    memory_gb: QuotasAPI.QuotaDimensionDetail;

    /**
     * Quota dimension detail.
     */
    vcpu: QuotasAPI.QuotaDimensionDetail;

    /**
     * Quota dimension detail.
     */
    vms: QuotasAPI.QuotaDimensionDetail;
  }
}

/**
 * Compute quota.
 */
export interface QuotaCompute {
  /**
   * Quota dimension detail.
   */
  memory_gb: QuotaDimensionDetail;

  /**
   * Quota dimension detail.
   */
  vcpu: QuotaDimensionDetail;
}

/**
 * Quota dimension detail.
 */
export interface QuotaDimensionDetail {
  limit: number;

  remaining: number;

  used: number;
}

export interface QuotaList {
  items: Array<Quota>;

  /**
   * Pagination response details.
   */
  pagination: Shared.Pagination;
}

/**
 * Networking quota.
 */
export interface QuotaNetworking {
  /**
   * Quota dimension detail.
   */
  public_ips: QuotaDimensionDetail;

  /**
   * Quota dimension detail.
   */
  vpcs: QuotaDimensionDetail;
}

/**
 * NKS quota.
 */
export interface QuotaNKS {
  /**
   * Quota dimension detail.
   */
  clusters: QuotaDimensionDetail;

  /**
   * Quota dimension detail.
   */
  node_pool_memory_gb: QuotaDimensionDetail;

  /**
   * Quota dimension detail.
   */
  node_pool_vcpu: QuotaDimensionDetail;

  /**
   * Quota dimension detail.
   */
  public_ips: QuotaDimensionDetail;
}

/**
 * Storage quota. object_storage is the data stored in the organization's buckets
 * in the region, in GB (10^9 bytes), rounded up per project. It is measured
 * periodically, so it can trail recent writes by several minutes and can exceed
 * the limit. New buckets cannot be created once used reaches the limit; a limit of
 * 0 means object storage is not available to the organization in the region.
 * volume_snapshots counts the organization's volume snapshots in the region, in
 * every status.
 */
export interface QuotaStorage {
  /**
   * Quota dimension detail.
   */
  abs: QuotaDimensionDetail;

  /**
   * Quota dimension detail.
   */
  object_storage: QuotaDimensionDetail;

  /**
   * Quota dimension detail.
   */
  volume_snapshots: QuotaDimensionDetail;
}

export interface QuotaListParams extends CursorParams {
  /**
   * Filter by region
   */
  region?: string;

  /**
   * Comma-separated sort terms in precedence order, each field:asc or field:desc.
   * Fields: region
   */
  sort?: string;
}

Quotas.Requests = Requests;

export declare namespace Quotas {
  export {
    type Quota as Quota,
    type QuotaCompute as QuotaCompute,
    type QuotaDimensionDetail as QuotaDimensionDetail,
    type QuotaList as QuotaList,
    type QuotaNetworking as QuotaNetworking,
    type QuotaNKS as QuotaNKS,
    type QuotaStorage as QuotaStorage,
    type QuotasCursor as QuotasCursor,
    type QuotaListParams as QuotaListParams,
  };

  export {
    Requests as Requests,
    type QuotaRequest as QuotaRequest,
    type QuotaRequestLimit as QuotaRequestLimit,
    type QuotaRequestList as QuotaRequestList,
    type QuotaRequestsCursor as QuotaRequestsCursor,
    type RequestCreateParams as RequestCreateParams,
    type RequestListParams as RequestListParams,
  };
}
