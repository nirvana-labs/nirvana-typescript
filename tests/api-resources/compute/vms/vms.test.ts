// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import NirvanaLabs from '@nirvana-labs/nirvana';

const client = new NirvanaLabs({
  apiKey: 'My API Key',
  baseURL: process.env['TEST_API_BASE_URL'] ?? 'http://127.0.0.1:4010',
});

describe('resource vms', () => {
  // Mock server tests are disabled
  test.skip('create: only required params', async () => {
    const responsePromise = client.compute.vms.create({
      boot_volume: { size: 100, type: 'abs' },
      instance_type: 'n1-standard-8',
      name: 'my-vm',
      project_id: '123e4567-e89b-12d3-a456-426614174000',
      public_ip_enabled: true,
      region: 'us-sva-2',
      ssh_key: {
        public_key: 'ssh-ed25519 AAAAC3NzaC1lZDI1NTE5AAAAIDBIASkmwNiLcdlW6927Zjt1Hf7Kw/PpEZ4Zm+wU9wn2',
      },
      subnet_id: '123e4567-e89b-12d3-a456-426614174000',
    });
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  // Mock server tests are disabled
  test.skip('create: required and optional params', async () => {
    const response = await client.compute.vms.create({
      boot_volume: {
        size: 100,
        type: 'abs',
        source_snapshot_id: '123e4567-e89b-12d3-a456-426614174000',
        tags: ['production', 'ethereum'],
      },
      instance_type: 'n1-standard-8',
      name: 'my-vm',
      project_id: '123e4567-e89b-12d3-a456-426614174000',
      public_ip_enabled: true,
      region: 'us-sva-2',
      ssh_key: {
        public_key: 'ssh-ed25519 AAAAC3NzaC1lZDI1NTE5AAAAIDBIASkmwNiLcdlW6927Zjt1Hf7Kw/PpEZ4Zm+wU9wn2',
      },
      subnet_id: '123e4567-e89b-12d3-a456-426614174000',
      data_volumes: [
        {
          name: 'my-data-volume',
          size: 100,
          type: 'abs',
          tags: ['production', 'ethereum'],
        },
      ],
      os_image_name: 'ubuntu-noble-2026-05-18',
      tags: ['production', 'ethereum'],
    });
  });

  // Mock server tests are disabled
  test.skip('get', async () => {
    const responsePromise = client.compute.vms.get('vm_id');
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  // Mock server tests are disabled
  test.skip('update', async () => {
    const responsePromise = client.compute.vms.update('vm_id', {});
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  // Mock server tests are disabled
  test.skip('delete', async () => {
    const responsePromise = client.compute.vms.delete('vm_id');
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  // Mock server tests are disabled
  test.skip('delete: request options and params are passed correctly', async () => {
    // ensure the request options are being passed correctly by passing an invalid HTTP method in order to cause an error
    await expect(
      client.compute.vms.delete('vm_id', { keep_data_volumes: true }, { path: '/_stainless_unknown_path' }),
    ).rejects.toThrow(NirvanaLabs.NotFoundError);
  });

  // Mock server tests are disabled
  test.skip('list: only required params', async () => {
    const responsePromise = client.compute.vms.list({ project_id: 'project_id' });
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  // Mock server tests are disabled
  test.skip('list: required and optional params', async () => {
    const response = await client.compute.vms.list({
      project_id: 'project_id',
      cursor: 'cursor',
      limit: 10,
      name: 'name',
      public_ip_enabled: true,
      region: 'region',
      sort: 'sort',
      status: 'ready',
      subnet_id: 'subnet_id',
      tags: ['string'],
      vpc_id: 'vpc_id',
    });
  });

  // Mock server tests are disabled
  test.skip('restart', async () => {
    const responsePromise = client.compute.vms.restart('vm_id');
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });
});
