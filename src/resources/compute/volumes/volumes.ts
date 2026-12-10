// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../../../core/resource';
import * as Shared from '../../shared';
import * as OperationsAPI from '../../operations/operations';
import * as AvailabilityAPI from './availability';
import { Availability, AvailabilityCreateParams, AvailabilityUpdateParams } from './availability';
import * as CostAPI from './cost';
import { Cost, CostCreateParams, CostUpdateParams } from './cost';
import * as SnapshotsAPI from './snapshots';
import {
  SnapshotCreateParams,
  SnapshotDeleteParams,
  SnapshotGetParams,
  Snapshots,
  VolumeSnapshot,
  VolumeSnapshotList,
  VolumeSnapshotStatus,
} from './snapshots';
import { APIPromise } from '../../../core/api-promise';
import { Cursor, type CursorParams, PagePromise } from '../../../core/pagination';
import { RequestOptions } from '../../../internal/request-options';
import { path } from '../../../internal/utils/path';

export class Volumes extends APIResource {
  availability: AvailabilityAPI.Availability = new AvailabilityAPI.Availability(this._client);
  cost: CostAPI.Cost = new CostAPI.Cost(this._client);
  snapshots: SnapshotsAPI.Snapshots = new SnapshotsAPI.Snapshots(this._client);

  /**
   * Create a Volume. Only data volumes can be created.
   *
   * @example
   * ```ts
   * const operation = await client.compute.volumes.create({
   *   name: 'my-data-volume',
   *   project_id: '123e4567-e89b-12d3-a456-426614174000',
   *   region: 'us-sva-2',
   *   size: 100,
   *   type: 'abs',
   * });
   * ```
   */
  create(body: VolumeCreateParams, options?: RequestOptions): APIPromise<OperationsAPI.Operation> {
    return this._client.post('/v1/compute/volumes', { body, ...options });
  }

  /**
   * Get a Volume.
   *
   * @example
   * ```ts
   * const volume = await client.compute.volumes.get(
   *   'volume_id',
   * );
   * ```
   */
  get(volumeID: string, options?: RequestOptions): APIPromise<Volume> {
    return this._client.get(path`/v1/compute/volumes/${volumeID}`, options);
  }

  /**
   * Update a Volume. Boot or data volumes can be updated.
   *
   * @example
   * ```ts
   * const operation = await client.compute.volumes.update(
   *   'volume_id',
   * );
   * ```
   */
  update(
    volumeID: string,
    body: VolumeUpdateParams,
    options?: RequestOptions,
  ): APIPromise<OperationsAPI.Operation> {
    return this._client.patch(path`/v1/compute/volumes/${volumeID}`, { body, ...options });
  }

  /**
   * Delete a boot or data volume. Its snapshots are deleted before the volume.
   *
   * @example
   * ```ts
   * const operation = await client.compute.volumes.delete(
   *   'volume_id',
   * );
   * ```
   */
  delete(volumeID: string, options?: RequestOptions): APIPromise<OperationsAPI.Operation> {
    return this._client.delete(path`/v1/compute/volumes/${volumeID}`, options);
  }

  /**
   * List all volumes
   *
   * @example
   * ```ts
   * // Automatically fetches more pages as needed.
   * for await (const volume of client.compute.volumes.list({
   *   project_id: 'project_id',
   * })) {
   *   // ...
   * }
   * ```
   */
  list(query: VolumeListParams, options?: RequestOptions): PagePromise<VolumesCursor, Volume> {
    return this._client.getAPIList('/v1/compute/volumes', Cursor<Volume>, { query, ...options });
  }

  /**
   * Attach a volume to a VM
   *
   * @example
   * ```ts
   * const operation = await client.compute.volumes.attach(
   *   'volume_id',
   *   { vm_id: '123e4567-e89b-12d3-a456-426614174000' },
   * );
   * ```
   */
  attach(
    volumeID: string,
    body: VolumeAttachParams,
    options?: RequestOptions,
  ): APIPromise<OperationsAPI.Operation> {
    return this._client.post(path`/v1/compute/volumes/${volumeID}/attach`, { body, ...options });
  }

  /**
   * Detach a volume from a VM
   *
   * @example
   * ```ts
   * const operation = await client.compute.volumes.detach(
   *   'volume_id',
   * );
   * ```
   */
  detach(volumeID: string, options?: RequestOptions): APIPromise<OperationsAPI.Operation> {
    return this._client.post(path`/v1/compute/volumes/${volumeID}/detach`, options);
  }
}

export type VolumesCursor = Cursor<Volume>;

/**
 * Volume details.
 */
export interface Volume {
  /**
   * Unique identifier for the Volume.
   */
  id: string;

  /**
   * When the Volume was created.
   */
  created_at: string;

  /**
   * Volume kind.
   */
  kind: VolumeKind;

  /**
   * Name of the Volume.
   */
  name: string;

  /**
   * Project ID the Volume belongs to.
   */
  project_id: string;

  /**
   * Region the resource is in.
   */
  region: Shared.RegionName;

  /**
   * Size of the Volume in GB.
   */
  size: number;

  /**
   * Status of the resource.
   */
  status: Shared.ResourceStatus;

  /**
   * Tags to attach to the Volume.
   */
  tags: Array<string>;

  /**
   * Type of the Volume.
   */
  type: VolumeType;

  /**
   * When the Volume was updated.
   */
  updated_at: string;

  /**
   * ID of the VM the Volume is attached to.
   */
  vm_id: string | null;

  /**
   * Name of the VM the Volume is attached to.
   */
  vm_name: string | null;
}

/**
 * Volume kind.
 */
export type VolumeKind = 'boot' | 'data';

export interface VolumeList {
  items: Array<Volume>;

  /**
   * Pagination response details.
   */
  pagination: Shared.Pagination;
}

/**
 * Type of the Volume.
 */
export type VolumeType = 'abs';

export interface VolumeCreateParams {
  /**
   * Name of the Volume.
   */
  name: string;

  /**
   * Project ID the Volume belongs to.
   */
  project_id: string;

  /**
   * Region the resource is in.
   */
  region: Shared.RegionName;

  /**
   * Size of the Volume in GB.
   */
  size: number;

  /**
   * Type of the Volume.
   */
  type: VolumeType;

  /**
   * ID of a ready snapshot in the same region. Omit vm_id when restoring a snapshot.
   * The requested size must be at least the snapshot's size.
   */
  source_snapshot_id?: string;

  /**
   * Tags to attach to the Volume.
   */
  tags?: Array<string>;

  /**
   * ID of the VM the Volume is attached to.
   */
  vm_id?: string;
}

export interface VolumeUpdateParams {
  /**
   * Name of the Volume.
   */
  name?: string;

  /**
   * Size of the Volume in GB.
   */
  size?: number;

  /**
   * Tags to attach to the Volume.
   */
  tags?: Array<string>;
}

export interface VolumeListParams extends CursorParams {
  /**
   * Project ID of resources to request
   */
  project_id: string;

  /**
   * Filter by whether the Volume is attached to a VM. Combine with vm_id and both
   * must hold.
   */
  attached?: boolean;

  /**
   * Filter by Volume kind
   */
  kind?: 'boot' | 'data';

  /**
   * Filter by a case-insensitive substring of the Volume name
   */
  name?: string;

  /**
   * Filter by region
   */
  region?: string;

  /**
   * Comma-separated sort terms in precedence order, each field:asc or field:desc.
   * Fields: created_at, updated_at, name, status, size
   */
  sort?: string;

  /**
   * Filter by Volume status
   */
  status?: 'pending' | 'creating' | 'updating' | 'ready' | 'deleting' | 'error';

  /**
   * Filter by tags. Repeat the parameter to require several tags; a Volume must
   * carry all of them.
   */
  tags?: Array<string>;

  /**
   * Filter by storage type
   */
  type?: 'abs';

  /**
   * Filter by the VM the Volume is attached to
   */
  vm_id?: string;
}

export interface VolumeAttachParams {
  /**
   * ID of the VM to attach the Volume to.
   */
  vm_id: string;
}

Volumes.Availability = Availability;
Volumes.Cost = Cost;
Volumes.Snapshots = Snapshots;

export declare namespace Volumes {
  export {
    type Volume as Volume,
    type VolumeKind as VolumeKind,
    type VolumeList as VolumeList,
    type VolumeType as VolumeType,
    type VolumesCursor as VolumesCursor,
    type VolumeCreateParams as VolumeCreateParams,
    type VolumeUpdateParams as VolumeUpdateParams,
    type VolumeListParams as VolumeListParams,
    type VolumeAttachParams as VolumeAttachParams,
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

  export {
    Snapshots as Snapshots,
    type VolumeSnapshot as VolumeSnapshot,
    type VolumeSnapshotList as VolumeSnapshotList,
    type VolumeSnapshotStatus as VolumeSnapshotStatus,
    type SnapshotCreateParams as SnapshotCreateParams,
    type SnapshotGetParams as SnapshotGetParams,
    type SnapshotDeleteParams as SnapshotDeleteParams,
  };
}
