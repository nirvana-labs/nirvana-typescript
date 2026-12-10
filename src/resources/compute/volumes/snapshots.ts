// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../../../core/resource';
import * as Shared from '../../shared';
import * as OperationsAPI from '../../operations/operations';
import { APIPromise } from '../../../core/api-promise';
import { RequestOptions } from '../../../internal/request-options';
import { path } from '../../../internal/utils/path';

export class Snapshots extends APIResource {
  /**
   * Take a snapshot of a Volume. The Volume must be ready. A Volume can have up to
   * 10 snapshots.
   *
   * @example
   * ```ts
   * const operation =
   *   await client.compute.volumes.snapshots.create(
   *     'volume_id',
   *     { name: 'before-upgrade' },
   *   );
   * ```
   */
  create(
    volumeID: string,
    body: SnapshotCreateParams,
    options?: RequestOptions,
  ): APIPromise<OperationsAPI.Operation> {
    return this._client.post(path`/v1/compute/volumes/${volumeID}/snapshots`, { body, ...options });
  }

  /**
   * Get a snapshot of a Volume.
   *
   * @example
   * ```ts
   * const volumeSnapshot =
   *   await client.compute.volumes.snapshots.get(
   *     'snapshot_id',
   *     { volume_id: 'volume_id' },
   *   );
   * ```
   */
  get(snapshotID: string, params: SnapshotGetParams, options?: RequestOptions): APIPromise<VolumeSnapshot> {
    const { volume_id } = params;
    return this._client.get(path`/v1/compute/volumes/${volume_id}/snapshots/${snapshotID}`, options);
  }

  /**
   * Delete a snapshot of a Volume. A snapshot can be deleted once it is ready or has
   * failed, and not while a Volume is being restored from it.
   *
   * @example
   * ```ts
   * const operation =
   *   await client.compute.volumes.snapshots.delete(
   *     'snapshot_id',
   *     { volume_id: 'volume_id' },
   *   );
   * ```
   */
  delete(
    snapshotID: string,
    params: SnapshotDeleteParams,
    options?: RequestOptions,
  ): APIPromise<OperationsAPI.Operation> {
    const { volume_id } = params;
    return this._client.delete(path`/v1/compute/volumes/${volume_id}/snapshots/${snapshotID}`, options);
  }

  /**
   * List the snapshots of a Volume, newest first.
   *
   * @example
   * ```ts
   * const volumeSnapshotList =
   *   await client.compute.volumes.snapshots.list('volume_id');
   * ```
   */
  list(volumeID: string, options?: RequestOptions): APIPromise<VolumeSnapshotList> {
    return this._client.get(path`/v1/compute/volumes/${volumeID}/snapshots`, options);
  }
}

/**
 * Volume snapshot details.
 */
export interface VolumeSnapshot {
  /**
   * Unique identifier for the snapshot.
   */
  id: string;

  /**
   * When the snapshot was created.
   */
  created_at: string;

  /**
   * Name of the snapshot.
   */
  name: string;

  /**
   * Project ID the snapshot belongs to.
   */
  project_id: string;

  /**
   * Region the resource is in.
   */
  region: Shared.RegionName;

  /**
   * Size of the volume when the snapshot was taken, in GB.
   */
  size: number;

  /**
   * Status of the snapshot. A snapshot can be restored from once it is ready.
   */
  status: VolumeSnapshotStatus;

  /**
   * When the snapshot was updated.
   */
  updated_at: string;

  /**
   * ID of the volume the snapshot was taken of.
   */
  volume_id: string;
}

export interface VolumeSnapshotList {
  items: Array<VolumeSnapshot>;

  /**
   * Pagination response details.
   */
  pagination: Shared.Pagination;
}

/**
 * Status of the snapshot. A snapshot can be restored from once it is ready.
 */
export type VolumeSnapshotStatus = 'creating' | 'ready' | 'error' | 'deleting';

export interface SnapshotCreateParams {
  /**
   * Name of the snapshot. It must be unique among the volume's snapshots.
   */
  name: string;
}

export interface SnapshotGetParams {
  /**
   * Volume ID
   */
  volume_id: string;
}

export interface SnapshotDeleteParams {
  /**
   * Volume ID
   */
  volume_id: string;
}

export declare namespace Snapshots {
  export {
    type VolumeSnapshot as VolumeSnapshot,
    type VolumeSnapshotList as VolumeSnapshotList,
    type VolumeSnapshotStatus as VolumeSnapshotStatus,
    type SnapshotCreateParams as SnapshotCreateParams,
    type SnapshotGetParams as SnapshotGetParams,
    type SnapshotDeleteParams as SnapshotDeleteParams,
  };
}
