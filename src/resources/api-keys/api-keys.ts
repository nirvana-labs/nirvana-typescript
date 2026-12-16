// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../../core/resource';
import * as APIKeysAPI from './api-keys';
import * as Shared from '../shared';
import { APIPromise } from '../../core/api-promise';
import { Cursor, type CursorParams, PagePromise } from '../../core/pagination';
import { buildHeaders } from '../../internal/headers';
import { RequestOptions } from '../../internal/request-options';
import { path } from '../../internal/utils/path';

export class APIKeys extends APIResource {
  /**
   * Create a new API key
   *
   * @example
   * ```ts
   * const apiKey = await client.apiKeys.create({
   *   expires_at: '2025-12-31T23:59:59Z',
   *   name: 'My API Key',
   *   permissions: [
   *     { permission: 'edit', resource_type: 'vm' },
   *   ],
   *   project_ids: [
   *     '123e4567-e89b-12d3-a456-426614174000',
   *     '123e4567-e89b-12d3-a456-426614174001',
   *   ],
   * });
   * ```
   */
  create(body: APIKeyCreateParams, options?: RequestOptions): APIPromise<APIKey> {
    return this._client.post('/v1/api_keys', { body, ...options });
  }

  /**
   * Get details about an API key
   *
   * @example
   * ```ts
   * const apiKey = await client.apiKeys.get('api_key_id');
   * ```
   */
  get(apiKeyID: string, options?: RequestOptions): APIPromise<APIKey> {
    return this._client.get(path`/v1/api_keys/${apiKeyID}`, options);
  }

  /**
   * Update an existing API key
   *
   * @example
   * ```ts
   * const apiKey = await client.apiKeys.update('api_key_id');
   * ```
   */
  update(apiKeyID: string, body: APIKeyUpdateParams, options?: RequestOptions): APIPromise<APIKey> {
    return this._client.patch(path`/v1/api_keys/${apiKeyID}`, { body, ...options });
  }

  /**
   * Delete an API key
   *
   * @example
   * ```ts
   * await client.apiKeys.delete('api_key_id');
   * ```
   */
  delete(apiKeyID: string, options?: RequestOptions): APIPromise<void> {
    return this._client.delete(path`/v1/api_keys/${apiKeyID}`, {
      ...options,
      headers: buildHeaders([{ Accept: '*/*' }, options?.headers]),
    });
  }

  /**
   * List all API keys
   *
   * @example
   * ```ts
   * // Automatically fetches more pages as needed.
   * for await (const apiKey of client.apiKeys.list()) {
   *   // ...
   * }
   * ```
   */
  list(
    query: APIKeyListParams | null | undefined = {},
    options?: RequestOptions,
  ): PagePromise<APIKeysCursor, APIKey> {
    return this._client.getAPIList('/v1/api_keys', Cursor<APIKey>, { query, ...options });
  }
}

export type APIKeysCursor = Cursor<APIKey>;

/**
 * API Key response.
 */
export interface APIKey {
  /**
   * API Key ID.
   */
  id: string;

  /**
   * When the API Key was created.
   */
  created_at: string;

  /**
   * When the API Key expires and is no longer valid.
   */
  expires_at: string;

  /**
   * First characters of the API Key, to tell it apart from others.
   */
  key_prefix: string;

  /**
   * Whether this API key is system-managed.
   */
  managed: boolean;

  /**
   * API Key name.
   */
  name: string;

  /**
   * Scoped permissions for this API key.
   */
  permissions: Array<APIKeyPermission>;

  /**
   * Project IDs this API key is scoped to.
   */
  project_ids: Array<string>;

  /**
   * IP filter rules.
   */
  source_ip_rule: Shared.SourceIPRuleResponse;

  /**
   * Status of the API Key.
   */
  status: 'active' | 'inactive' | 'expired';

  /**
   * Tags to attach to the API Key.
   */
  tags: Array<string>;

  /**
   * When the API Key was updated.
   */
  updated_at: string;

  /**
   * API Key. Only returned on creation.
   */
  key?: string;

  /**
   * When the API Key starts to be valid.
   */
  starts_at?: string;
}

export interface APIKeyList {
  items: Array<APIKey>;

  /**
   * Pagination response details.
   */
  pagination: Shared.Pagination;
}

/**
 * API Key permission.
 */
export interface APIKeyPermission {
  /**
   * Permission level: "read" or "edit".
   */
  permission: APIPermissionLevel;

  /**
   * Resource type this permission applies to.
   */
  resource_type: APIPermissionResourceType;
}

/**
 * Permission level: "read" or "edit".
 */
export type APIPermissionLevel = 'read' | 'edit';

/**
 * Resource type this permission applies to.
 */
export type APIPermissionResourceType =
  | 'vm'
  | 'vpc'
  | 'volume'
  | 'bucket'
  | 'object_storage_key'
  | 'rpc_node_dedicated'
  | 'rpc_node_flex'
  | 'nks_cluster'
  | 'nks_node_pool'
  | 'project'
  | 'api_key'
  | 'organization'
  | 'audit_log'
  | 'usage'
  | 'billing'
  | 'billing_x402'
  | 'sandbox_cluster'
  | 'sandbox_vm'
  | 'sandbox';

export interface APIKeyCreateParams {
  /**
   * When the API Key expires and is no longer valid.
   */
  expires_at: string;

  /**
   * API Key name.
   */
  name: string;

  /**
   * Scoped permissions for this API key. At least one is required.
   */
  permissions: Array<APIKeyCreateParams.Permission>;

  /**
   * Project IDs this API key is scoped to. At least one is required.
   */
  project_ids: Array<string>;

  /**
   * IP filter rules.
   */
  source_ip_rule?: Shared.SourceIPRule;

  /**
   * When the API Key starts to be valid.
   */
  starts_at?: string;

  /**
   * Tags to attach to the API Key.
   */
  tags?: Array<string>;
}

export namespace APIKeyCreateParams {
  /**
   * API Key permission request.
   */
  export interface Permission {
    /**
     * Permission level: "read" or "edit".
     */
    permission: APIKeysAPI.APIPermissionLevel;

    /**
     * Resource type this permission applies to.
     */
    resource_type: APIKeysAPI.APIPermissionResourceType;
  }
}

export interface APIKeyUpdateParams {
  /**
   * API Key name.
   */
  name?: string;

  /**
   * Scoped permissions for this API key. When provided, replaces the entire set. At
   * least one is required.
   */
  permissions?: Array<APIKeyUpdateParams.Permission>;

  /**
   * Project IDs this API key is scoped to. When provided, replaces the entire set.
   * At least one is required.
   */
  project_ids?: Array<string>;

  /**
   * IP filter rules.
   */
  source_ip_rule?: Shared.SourceIPRule;

  /**
   * Tags to attach to the API Key.
   */
  tags?: Array<string>;
}

export namespace APIKeyUpdateParams {
  /**
   * API Key permission request.
   */
  export interface Permission {
    /**
     * Permission level: "read" or "edit".
     */
    permission: APIKeysAPI.APIPermissionLevel;

    /**
     * Resource type this permission applies to.
     */
    resource_type: APIKeysAPI.APIPermissionResourceType;
  }
}

export interface APIKeyListParams extends CursorParams {
  /**
   * Filter by a case-insensitive substring of the API key name
   */
  name?: string;

  /**
   * Comma-separated sort terms in precedence order, each field:asc or field:desc.
   * Fields: created_at, updated_at, name, expires_at
   */
  sort?: string;

  /**
   * Filter by API key status, read against the current instant
   */
  status?: 'active' | 'inactive' | 'expired';

  /**
   * Filter by tags. Repeat the parameter to require several tags; an API key must
   * carry all of them.
   */
  tags?: Array<string>;
}

export declare namespace APIKeys {
  export {
    type APIKey as APIKey,
    type APIKeyList as APIKeyList,
    type APIKeyPermission as APIKeyPermission,
    type APIPermissionLevel as APIPermissionLevel,
    type APIPermissionResourceType as APIPermissionResourceType,
    type APIKeysCursor as APIKeysCursor,
    type APIKeyCreateParams as APIKeyCreateParams,
    type APIKeyUpdateParams as APIKeyUpdateParams,
    type APIKeyListParams as APIKeyListParams,
  };
}
