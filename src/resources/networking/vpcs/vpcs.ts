// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../../../core/resource';
import * as Shared from '../../shared';
import * as OperationsAPI from '../../operations/operations';
import * as AvailabilityAPI from './availability';
import { Availability, AvailabilityCreateParams, AvailabilityUpdateParams } from './availability';
import * as CostAPI from './cost';
import { Cost, CostCreateParams, CostUpdateParams } from './cost';
import { APIPromise } from '../../../core/api-promise';
import { Cursor, type CursorParams, PagePromise } from '../../../core/pagination';
import { RequestOptions } from '../../../internal/request-options';
import { path } from '../../../internal/utils/path';

export class VPCs extends APIResource {
  availability: AvailabilityAPI.Availability = new AvailabilityAPI.Availability(this._client);
  cost: CostAPI.Cost = new CostAPI.Cost(this._client);

  /**
   * Create a VPC
   *
   * @example
   * ```ts
   * const operation = await client.networking.vpcs.create({
   *   name: 'my-vpc',
   *   project_id: '123e4567-e89b-12d3-a456-426614174000',
   *   region: 'us-sva-2',
   *   subnet_name: 'my-subnet',
   * });
   * ```
   */
  create(body: VPCCreateParams, options?: RequestOptions): APIPromise<OperationsAPI.Operation> {
    return this._client.post('/v1/networking/vpcs', { body, ...options });
  }

  /**
   * Get details about a VPC
   *
   * @example
   * ```ts
   * const vpc = await client.networking.vpcs.get('vpc_id');
   * ```
   */
  get(vpcID: string, options?: RequestOptions): APIPromise<VPC> {
    return this._client.get(path`/v1/networking/vpcs/${vpcID}`, options);
  }

  /**
   * Update a VPC
   *
   * @example
   * ```ts
   * const operation = await client.networking.vpcs.update(
   *   'vpc_id',
   * );
   * ```
   */
  update(
    vpcID: string,
    body: VPCUpdateParams,
    options?: RequestOptions,
  ): APIPromise<OperationsAPI.Operation> {
    return this._client.patch(path`/v1/networking/vpcs/${vpcID}`, { body, ...options });
  }

  /**
   * Delete a VPC and its firewall rules
   *
   * @example
   * ```ts
   * const operation = await client.networking.vpcs.delete(
   *   'vpc_id',
   * );
   * ```
   */
  delete(vpcID: string, options?: RequestOptions): APIPromise<OperationsAPI.Operation> {
    return this._client.delete(path`/v1/networking/vpcs/${vpcID}`, options);
  }

  /**
   * List all VPCs
   *
   * @example
   * ```ts
   * // Automatically fetches more pages as needed.
   * for await (const vpc of client.networking.vpcs.list({
   *   project_id: 'project_id',
   * })) {
   *   // ...
   * }
   * ```
   */
  list(query: VPCListParams, options?: RequestOptions): PagePromise<VPCsCursor, VPC> {
    return this._client.getAPIList('/v1/networking/vpcs', Cursor<VPC>, { query, ...options });
  }
}

export type VPCsCursor = Cursor<VPC>;

/**
 * Subnet of the VPC.
 */
export interface Subnet {
  /**
   * Unique identifier for the Subnet.
   */
  id: string;

  /**
   * CIDR block for the Subnet.
   */
  cidr: string;

  /**
   * When the Subnet was created.
   */
  created_at: string;

  /**
   * Name of the Subnet.
   */
  name: string;

  /**
   * When the Subnet was updated.
   */
  updated_at: string;
}

/**
 * VPC details.
 */
export interface VPC {
  /**
   * Unique identifier for the VPC.
   */
  id: string;

  /**
   * When the VPC was created.
   */
  created_at: string;

  /**
   * IDs of the Firewall Rules associated with the VPC.
   */
  firewall_rule_ids: Array<string>;

  /**
   * What manages the resource, or null when nothing does. A managed resource can be
   * read but not changed.
   */
  managed_by: VPC.ManagedBy | null;

  /**
   * Name of the VPC.
   */
  name: string;

  /**
   * Project ID the VPC belongs to.
   */
  project_id: string;

  /**
   * Region the resource is in.
   */
  region: Shared.RegionName;

  /**
   * Status of the resource.
   */
  status: Shared.ResourceStatus;

  /**
   * Subnet of the VPC.
   */
  subnet: Subnet;

  /**
   * Tags to attach to the VPC.
   */
  tags: Array<string>;

  /**
   * When the VPC was updated.
   */
  updated_at: string;
}

export namespace VPC {
  /**
   * What manages the resource, or null when nothing does. A managed resource can be
   * read but not changed.
   */
  export interface ManagedBy {
    /**
     * ID of the thing managing the resource. For a vpc_egress_policy, the ID of the
     * VPC.
     */
    id: string;

    /**
     * Kind of thing managing the resource. A vpc_egress_policy manages the Firewall
     * Rules that block outbound traffic to ports commonly used for abuse.
     */
    type: 'sandbox_cluster' | 'vpc_egress_policy';
  }
}

export interface VPCList {
  items: Array<VPC>;

  /**
   * Pagination response details.
   */
  pagination: Shared.Pagination;
}

export interface VPCCreateParams {
  /**
   * Name of the VPC.
   */
  name: string;

  /**
   * Project ID the VPC belongs to.
   */
  project_id: string;

  /**
   * Region the resource is in.
   */
  region: Shared.RegionName;

  /**
   * Name of the subnet to create.
   */
  subnet_name: string;

  /**
   * Tags to attach to the VPC.
   */
  tags?: Array<string>;
}

export interface VPCUpdateParams {
  /**
   * Name of the VPC.
   */
  name?: string;

  /**
   * Name of the subnet to create.
   */
  subnet_name?: string;

  /**
   * Tags to attach to the VPC.
   */
  tags?: Array<string>;
}

export interface VPCListParams extends CursorParams {
  /**
   * Project ID of resources to request
   */
  project_id: string;

  /**
   * Filter by a case-insensitive substring of the VPC name
   */
  name?: string;

  /**
   * Filter by region
   */
  region?: string;

  /**
   * Comma-separated sort terms in precedence order, each field:asc or field:desc.
   * Fields: created_at, updated_at, name, status
   */
  sort?: string;

  /**
   * Filter by VPC status
   */
  status?: 'pending' | 'creating' | 'updating' | 'ready' | 'deleting' | 'error';

  /**
   * Filter by tags. Repeat the parameter to require several tags; a VPC must carry
   * all of them.
   */
  tags?: Array<string>;
}

VPCs.Availability = Availability;
VPCs.Cost = Cost;

export declare namespace VPCs {
  export {
    type Subnet as Subnet,
    type VPC as VPC,
    type VPCList as VPCList,
    type VPCsCursor as VPCsCursor,
    type VPCCreateParams as VPCCreateParams,
    type VPCUpdateParams as VPCUpdateParams,
    type VPCListParams as VPCListParams,
  };

  export {
    Availability as Availability,
    type AvailabilityCreateParams as AvailabilityCreateParams,
    type AvailabilityUpdateParams as AvailabilityUpdateParams,
  };

  export {
    Cost as Cost,
    type CostCreateParams as CostCreateParams,
    type CostUpdateParams as CostUpdateParams,
  };
}
