// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../../core/resource';
import * as Shared from '../shared';
import { APIPromise } from '../../core/api-promise';
import { Cursor, type CursorParams, PagePromise } from '../../core/pagination';
import { RequestOptions } from '../../internal/request-options';
import { path } from '../../internal/utils/path';

export class UsageResource extends APIResource {
  /**
   * Get the usage record for a single resource (metadata plus dimension history) for
   * the current organization.
   *
   * @example
   * ```ts
   * const usage = await client.usage.get(
   *   '123e4567-e89b-12d3-a456-426614174000',
   * );
   * ```
   */
  get(resourceID: string, options?: RequestOptions): APIPromise<Usage> {
    return this._client.get(path`/v1/usage/${resourceID}`, options);
  }

  /**
   * List per-resource usage records for the current organization. Each item is one
   * resource with its nested dimension history (active and closed segments).
   *
   * @example
   * ```ts
   * // Automatically fetches more pages as needed.
   * for await (const usage of client.usage.list()) {
   *   // ...
   * }
   * ```
   */
  list(
    query: UsageListParams | null | undefined = {},
    options?: RequestOptions,
  ): PagePromise<UsagesCursor, Usage> {
    return this._client.getAPIList('/v1/usage', Cursor<Usage>, { query, ...options });
  }
}

export type UsagesCursor = Cursor<Usage>;

/**
 * Usage record for a single metered resource.
 */
export interface Usage {
  dimensions: Array<UsageDimension>;

  ended_at: string | null;

  project_id: string;

  /**
   * Region the resource is in.
   */
  region: Shared.RegionName;

  resource_id: string;

  /**
   * Kind of metered resource a ledger row belongs to.
   */
  resource_type: UsageResourceType;

  started_at: string;
}

/**
 * Top-level dimension entry; bundle heads expand via children.
 */
export interface UsageDimension {
  id: string;

  dimension: string;

  ended_at: string | null;

  quantity: number;

  started_at: string;

  children?: Array<UsageDimensionLeaf>;
}

/**
 * One ledger segment for a (resource, dimension) pair.
 */
export interface UsageDimensionLeaf {
  id: string;

  dimension: string;

  ended_at: string | null;

  quantity: number;

  started_at: string;
}

export interface UsageList {
  items: Array<Usage>;

  /**
   * Pagination response details.
   */
  pagination: Shared.Pagination;
}

/**
 * Kind of metered resource a ledger row belongs to.
 */
export type UsageResourceType =
  | 'vm'
  | 'volume'
  | 'vpc'
  | 'nks_cluster'
  | 'nks_node_pool'
  | 'nks_load_balancer'
  | 'object_storage_user'
  | 'sandbox_cluster'
  | 'sandbox_vm'
  | 'sandbox'
  | 'volume_snapshot';

export interface UsageListParams extends CursorParams {
  /**
   * Only resources metered at or before this RFC 3339 instant
   */
  active_at_max?: string;

  /**
   * Only resources metered at or after this RFC 3339 instant; a window a usage row
   * must overlap
   */
  active_at_min?: string;

  /**
   * Only resources with usage in this dimension
   */
  dimension?: string;

  /**
   * Filter by region
   */
  region?: string;

  /**
   * Filter by a single resource
   */
  resource_id?: string;

  /**
   * Filter by metered resource kind
   */
  resource_type?:
    | 'vm'
    | 'volume'
    | 'vpc'
    | 'nks_cluster'
    | 'nks_node_pool'
    | 'nks_load_balancer'
    | 'object_storage_user'
    | 'sandbox_cluster'
    | 'sandbox_vm'
    | 'sandbox';

  /**
   * Sort term as field:asc or field:desc. Field: created_at, the resource's earliest
   * usage row matching the filters
   */
  sort?: string;
}

export declare namespace UsageResource {
  export {
    type Usage as Usage,
    type UsageDimension as UsageDimension,
    type UsageDimensionLeaf as UsageDimensionLeaf,
    type UsageList as UsageList,
    type UsageResourceType as UsageResourceType,
    type UsagesCursor as UsagesCursor,
    type UsageListParams as UsageListParams,
  };
}
