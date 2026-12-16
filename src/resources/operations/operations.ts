// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../../core/resource';
import * as Shared from '../shared';
import { APIPromise } from '../../core/api-promise';
import { Cursor, type CursorParams, PagePromise } from '../../core/pagination';
import { RequestOptions } from '../../internal/request-options';
import { path } from '../../internal/utils/path';

export class Operations extends APIResource {
  /**
   * Get details about a specific operation
   */
  get(operationID: string, options?: RequestOptions): APIPromise<Operation> {
    return this._client.get(path`/v1/operations/${operationID}`, options);
  }

  /**
   * List all operations
   */
  list(query: OperationListParams, options?: RequestOptions): PagePromise<OperationsCursor, Operation> {
    return this._client.getAPIList('/v1/operations', Cursor<Operation>, { query, ...options });
  }
}

export type OperationsCursor = Cursor<Operation>;

/**
 * Operation details.
 */
export interface Operation {
  /**
   * Unique identifier for the Operation.
   */
  id: string;

  /**
   * When the Operation was created.
   */
  created_at: string;

  /**
   * Structured details about what an operation is changing.
   */
  details: OperationDetails | null;

  /**
   * Why the Operation failed. Null unless its status is failed, and for some
   * Operations that failed without a recorded reason.
   */
  error: Operation.Error | null;

  /**
   * Kind of Operation.
   */
  kind: OperationKind;

  /**
   * Project ID the Operation belongs to.
   */
  project_id: string;

  /**
   * ID of the resource that the Operation is acting on.
   */
  resource_id: string;

  /**
   * Status of the Operation.
   */
  status: OperationStatus;

  /**
   * Type of Operation.
   */
  type: OperationType;

  /**
   * When the Operation was updated.
   */
  updated_at: string;
}

export namespace Operation {
  /**
   * Why the Operation failed. Null unless its status is failed, and for some
   * Operations that failed without a recorded reason.
   */
  export interface Error {
    /**
     * Human-readable description of the error, including when the Operation may have
     * left the resource in an error state.
     */
    message: string;

    /**
     * Type of the error: the type a request failing with the same error returns, such
     * as QUOTA_EXCEEDED_ERROR; CAPACITY_UNAVAILABLE when the region didn't have the
     * capacity for the Operation, which may succeed later or in another region; or
     * UNEXPECTED_ERROR when the Operation failed for a reason other than the request
     * itself.
     */
    type: string;
  }
}

/**
 * Map of changed field names to their from/to diffs. Keys depend on the parent
 * operation's kind+type.
 */
export type OperationChanges = { [key: string]: OperationFieldDiff };

/**
 * Structured details about what an operation is changing.
 */
export interface OperationDetails {
  /**
   * Map of changed field names to their from/to diffs. Keys depend on the parent
   * operation's kind+type.
   */
  changes: OperationChanges;

  /**
   * Map of parameter names to the values that shape how the operation carries out
   * its changes. Keys depend on the parent operation's kind+type. Values are scalars
   * (string, number, boolean) or string arrays.
   */
  parameters?: { [key: string]: string | number | boolean | Array<string> };

  /**
   * Map of result names to what the operation brought about, recorded as it runs.
   * Keys depend on the parent operation's kind+type. Values are scalars (string,
   * number, boolean) or string arrays.
   */
  results?: { [key: string]: string | number | boolean | Array<string> };
}

/**
 * A single field's before/after pair on an operation. Values are scalars (string,
 * number, boolean) or string arrays.
 */
export interface OperationFieldDiff {
  /**
   * Previous value.
   */
  from: string | number | boolean | Array<string>;

  /**
   * New value.
   */
  to: string | number | boolean | Array<string>;
}

/**
 * Kind of Operation.
 */
export type OperationKind =
  | 'vm'
  | 'volume'
  | 'vpc'
  | 'firewall_rule'
  | 'nks_cluster'
  | 'nks_node_pool'
  | 'sandbox_cluster'
  | 'sandbox_vm'
  | 'bucket'
  | 'volume_snapshot';

export interface OperationList {
  items: Array<Operation>;

  /**
   * Pagination response details.
   */
  pagination: Shared.Pagination;
}

/**
 * Status of the Operation.
 */
export type OperationStatus = 'pending' | 'running' | 'done' | 'failed' | 'unknown';

/**
 * Type of Operation.
 */
export type OperationType = 'create' | 'update' | 'delete' | 'restart' | 'pause' | 'resume';

export interface OperationListParams extends CursorParams {
  /**
   * Project ID of resources to request
   */
  project_id: string;

  /**
   * Only operations started at or before this RFC 3339 instant
   */
  created_at_max?: string;

  /**
   * Only operations started at or after this RFC 3339 instant
   */
  created_at_min?: string;

  /**
   * Filter by the kind of resource the operation acts on
   */
  kind?:
    | 'vm'
    | 'volume'
    | 'vpc'
    | 'firewall_rule'
    | 'connect_connection'
    | 'nks_cluster'
    | 'nks_node_pool'
    | 'nks_load_balancer'
    | 'nks_node'
    | 'sandbox_cluster'
    | 'sandbox_vm'
    | 'bucket';

  /**
   * Filter by the resource the operation acts on
   */
  resource_id?: string;

  /**
   * Comma-separated sort terms in precedence order, each field:asc or field:desc.
   * Fields: created_at, updated_at
   */
  sort?: string;

  /**
   * Filter by operation status
   */
  status?: 'pending' | 'running' | 'done' | 'failed' | 'unknown';

  /**
   * Filter by operation type
   */
  type?: 'create' | 'update' | 'delete' | 'restart' | 'pause' | 'resume';
}

export declare namespace Operations {
  export {
    type Operation as Operation,
    type OperationChanges as OperationChanges,
    type OperationDetails as OperationDetails,
    type OperationFieldDiff as OperationFieldDiff,
    type OperationKind as OperationKind,
    type OperationList as OperationList,
    type OperationStatus as OperationStatus,
    type OperationType as OperationType,
    type OperationsCursor as OperationsCursor,
    type OperationListParams as OperationListParams,
  };
}
