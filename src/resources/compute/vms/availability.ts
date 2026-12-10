// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../../../core/resource';
import * as Shared from '../../shared';
import * as VMsAPI from './vms';
import * as VolumesAPI from '../volumes/volumes';
import { APIPromise } from '../../../core/api-promise';
import { buildHeaders } from '../../../internal/headers';
import { RequestOptions } from '../../../internal/request-options';
import { path } from '../../../internal/utils/path';

export class Availability extends APIResource {
  /**
   * Check VM Create Availability
   *
   * @example
   * ```ts
   * await client.compute.vms.availability.create({
   *   boot_volume: { size: 100, type: 'abs' },
   *   instance_type: 'n1-standard-8',
   *   name: 'my-vm',
   *   project_id: '123e4567-e89b-12d3-a456-426614174000',
   *   public_ip_enabled: true,
   *   region: 'us-sva-2',
   *   ssh_key: {
   *     public_key:
   *       'ssh-ed25519 AAAAC3NzaC1lZDI1NTE5AAAAIDBIASkmwNiLcdlW6927Zjt1Hf7Kw/PpEZ4Zm+wU9wn2',
   *   },
   *   subnet_id: '123e4567-e89b-12d3-a456-426614174000',
   * });
   * ```
   */
  create(body: AvailabilityCreateParams, options?: RequestOptions): APIPromise<void> {
    return this._client.post('/v1/compute/vms/availability', {
      body,
      ...options,
      headers: buildHeaders([{ Accept: '*/*' }, options?.headers]),
    });
  }

  /**
   * Check VM Update Availability
   *
   * @example
   * ```ts
   * await client.compute.vms.availability.update('vm_id');
   * ```
   */
  update(vmID: string, body: AvailabilityUpdateParams, options?: RequestOptions): APIPromise<void> {
    return this._client.patch(path`/v1/compute/vms/${vmID}/availability`, {
      body,
      ...options,
      headers: buildHeaders([{ Accept: '*/*' }, options?.headers]),
    });
  }
}

export interface AvailabilityCreateParams {
  /**
   * Boot volume for the VM.
   */
  boot_volume: AvailabilityCreateParams.BootVolume;

  /**
   * Instance type name.
   */
  instance_type: string;

  /**
   * Name of the VM.
   */
  name: string;

  /**
   * Project ID to create the VM in.
   */
  project_id: string;

  /**
   * Whether to enable public IP for the VM.
   */
  public_ip_enabled: boolean;

  /**
   * Region the resource is in.
   */
  region: Shared.RegionName;

  /**
   * Public SSH key configuration for the VM.
   */
  ssh_key: VMsAPI.SSHKeyRequest;

  /**
   * ID of the subnet to use for the VM.
   */
  subnet_id: string;

  /**
   * Data volumes for the VM.
   */
  data_volumes?: Array<AvailabilityCreateParams.DataVolume>;

  /**
   * Name of the OS Image to use for the VM. Required unless
   * boot_volume.source_snapshot_id is set.
   */
  os_image_name?: string;

  /**
   * Tags to attach to the VM.
   */
  tags?: Array<string>;
}

export namespace AvailabilityCreateParams {
  /**
   * Boot volume for the VM.
   */
  export interface BootVolume {
    /**
     * Size of the Volume in GB.
     */
    size: number;

    /**
     * Type of the Volume.
     */
    type: VolumesAPI.VolumeType;

    /**
     * ID of a ready snapshot in the VM's region to restore the boot volume from,
     * instead of the OS image. Omit os_image_name when it is set. The size must be at
     * least the snapshot's size.
     */
    source_snapshot_id?: string;

    /**
     * Tags to attach to the Volume.
     */
    tags?: Array<string>;
  }

  /**
   * VM data volume create request.
   */
  export interface DataVolume {
    /**
     * Name of the Volume.
     */
    name: string;

    /**
     * Size of the Volume in GB.
     */
    size: number;

    /**
     * Type of the Volume.
     */
    type: VolumesAPI.VolumeType;

    /**
     * Tags to attach to the Volume.
     */
    tags?: Array<string>;
  }
}

export interface AvailabilityUpdateParams {
  /**
   * Instance type name.
   */
  instance_type?: string;

  /**
   * Name of the VM.
   */
  name?: string;

  /**
   * Whether to enable public IP for the VM.
   */
  public_ip_enabled?: boolean;

  /**
   * Tags to attach to the VM.
   */
  tags?: Array<string>;
}

export declare namespace Availability {
  export {
    type AvailabilityCreateParams as AvailabilityCreateParams,
    type AvailabilityUpdateParams as AvailabilityUpdateParams,
  };
}
