# Compute

## VMs

Types:

- <code><a href="./src/resources/compute/vms/vms.ts">CPUConfig</a></code>
- <code><a href="./src/resources/compute/vms/vms.ts">MemoryConfig</a></code>
- <code><a href="./src/resources/compute/vms/vms.ts">OSImage</a></code>
- <code><a href="./src/resources/compute/vms/vms.ts">SSHKeyRequest</a></code>
- <code><a href="./src/resources/compute/vms/vms.ts">VM</a></code>
- <code><a href="./src/resources/compute/vms/vms.ts">VMList</a></code>

Methods:

- <code title="post /v1/compute/vms">client.compute.vms.<a href="./src/resources/compute/vms/vms.ts">create</a>({ ...params }) -> Operation</code>
- <code title="get /v1/compute/vms/{vm_id}">client.compute.vms.<a href="./src/resources/compute/vms/vms.ts">get</a>(vmID) -> VM</code>
- <code title="patch /v1/compute/vms/{vm_id}">client.compute.vms.<a href="./src/resources/compute/vms/vms.ts">update</a>(vmID, { ...params }) -> Operation</code>
- <code title="delete /v1/compute/vms/{vm_id}">client.compute.vms.<a href="./src/resources/compute/vms/vms.ts">delete</a>(vmID, { ...params }) -> Operation</code>
- <code title="get /v1/compute/vms">client.compute.vms.<a href="./src/resources/compute/vms/vms.ts">list</a>({ ...params }) -> VMsCursor</code>
- <code title="post /v1/compute/vms/{vm_id}/restart">client.compute.vms.<a href="./src/resources/compute/vms/vms.ts">restart</a>(vmID) -> Operation</code>

### Availability

Methods:

- <code title="post /v1/compute/vms/availability">client.compute.vms.availability.<a href="./src/resources/compute/vms/availability.ts">create</a>({ ...params }) -> void</code>
- <code title="patch /v1/compute/vms/{vm_id}/availability">client.compute.vms.availability.<a href="./src/resources/compute/vms/availability.ts">update</a>(vmID, { ...params }) -> void</code>

### Cost

Methods:

- <code title="post /v1/compute/vms/cost">client.compute.vms.cost.<a href="./src/resources/compute/vms/cost.ts">create</a>({ ...params }) -> CostQuote</code>
- <code title="patch /v1/compute/vms/{vm_id}/cost">client.compute.vms.cost.<a href="./src/resources/compute/vms/cost.ts">update</a>(vmID, { ...params }) -> CostQuoteUpdate</code>

### Volumes

Methods:

- <code title="get /v1/compute/vms/{vm_id}/volumes">client.compute.vms.volumes.<a href="./src/resources/compute/vms/volumes.ts">list</a>(vmID, { ...params }) -> VolumesCursor</code>

### OSImages

Methods:

- <code title="get /v1/compute/vms/os_images">client.compute.vms.osImages.<a href="./src/resources/compute/vms/os-images.ts">list</a>({ ...params }) -> OSImagesCursor</code>

### Metrics

Types:

- <code><a href="./src/resources/compute/vms/metrics.ts">VMMetricPoint</a></code>
- <code><a href="./src/resources/compute/vms/metrics.ts">VMMetricSeries</a></code>
- <code><a href="./src/resources/compute/vms/metrics.ts">VMMetrics</a></code>

Methods:

- <code title="get /v1/compute/vms/{vm_id}/metrics">client.compute.vms.metrics.<a href="./src/resources/compute/vms/metrics.ts">list</a>(vmID, { ...params }) -> VMMetrics</code>

### MetricDescriptors

Types:

- <code><a href="./src/resources/compute/vms/metric-descriptors.ts">VMMetricDescriptor</a></code>
- <code><a href="./src/resources/compute/vms/metric-descriptors.ts">VMMetricDescriptorList</a></code>

Methods:

- <code title="get /v1/compute/metric_descriptors">client.compute.vms.metricDescriptors.<a href="./src/resources/compute/vms/metric-descriptors.ts">list</a>() -> VMMetricDescriptorList</code>

## Volumes

Types:

- <code><a href="./src/resources/compute/volumes/volumes.ts">Volume</a></code>
- <code><a href="./src/resources/compute/volumes/volumes.ts">VolumeKind</a></code>
- <code><a href="./src/resources/compute/volumes/volumes.ts">VolumeList</a></code>
- <code><a href="./src/resources/compute/volumes/volumes.ts">VolumeType</a></code>

Methods:

- <code title="post /v1/compute/volumes">client.compute.volumes.<a href="./src/resources/compute/volumes/volumes.ts">create</a>({ ...params }) -> Operation</code>
- <code title="get /v1/compute/volumes/{volume_id}">client.compute.volumes.<a href="./src/resources/compute/volumes/volumes.ts">get</a>(volumeID) -> Volume</code>
- <code title="patch /v1/compute/volumes/{volume_id}">client.compute.volumes.<a href="./src/resources/compute/volumes/volumes.ts">update</a>(volumeID, { ...params }) -> Operation</code>
- <code title="delete /v1/compute/volumes/{volume_id}">client.compute.volumes.<a href="./src/resources/compute/volumes/volumes.ts">delete</a>(volumeID) -> Operation</code>
- <code title="get /v1/compute/volumes">client.compute.volumes.<a href="./src/resources/compute/volumes/volumes.ts">list</a>({ ...params }) -> VolumesCursor</code>
- <code title="post /v1/compute/volumes/{volume_id}/attach">client.compute.volumes.<a href="./src/resources/compute/volumes/volumes.ts">attach</a>(volumeID, { ...params }) -> Operation</code>
- <code title="post /v1/compute/volumes/{volume_id}/detach">client.compute.volumes.<a href="./src/resources/compute/volumes/volumes.ts">detach</a>(volumeID) -> Operation</code>

### Availability

Methods:

- <code title="post /v1/compute/volumes/availability">client.compute.volumes.availability.<a href="./src/resources/compute/volumes/availability.ts">create</a>({ ...params }) -> void</code>
- <code title="patch /v1/compute/volumes/{volume_id}/availability">client.compute.volumes.availability.<a href="./src/resources/compute/volumes/availability.ts">update</a>(volumeID, { ...params }) -> void</code>

### Cost

Methods:

- <code title="post /v1/compute/volumes/cost">client.compute.volumes.cost.<a href="./src/resources/compute/volumes/cost.ts">create</a>({ ...params }) -> CostQuote</code>
- <code title="patch /v1/compute/volumes/{volume_id}/cost">client.compute.volumes.cost.<a href="./src/resources/compute/volumes/cost.ts">update</a>(volumeID, { ...params }) -> CostQuoteUpdate</code>

### Snapshots

Types:

- <code><a href="./src/resources/compute/volumes/snapshots.ts">VolumeSnapshot</a></code>
- <code><a href="./src/resources/compute/volumes/snapshots.ts">VolumeSnapshotList</a></code>
- <code><a href="./src/resources/compute/volumes/snapshots.ts">VolumeSnapshotStatus</a></code>

Methods:

- <code title="post /v1/compute/volumes/{volume_id}/snapshots">client.compute.volumes.snapshots.<a href="./src/resources/compute/volumes/snapshots.ts">create</a>(volumeID, { ...params }) -> Operation</code>
- <code title="get /v1/compute/volumes/{volume_id}/snapshots/{snapshot_id}">client.compute.volumes.snapshots.<a href="./src/resources/compute/volumes/snapshots.ts">get</a>(snapshotID, { ...params }) -> VolumeSnapshot</code>
- <code title="delete /v1/compute/volumes/{volume_id}/snapshots/{snapshot_id}">client.compute.volumes.snapshots.<a href="./src/resources/compute/volumes/snapshots.ts">delete</a>(snapshotID, { ...params }) -> Operation</code>
- <code title="get /v1/compute/volumes/{volume_id}/snapshots">client.compute.volumes.snapshots.<a href="./src/resources/compute/volumes/snapshots.ts">list</a>(volumeID) -> VolumeSnapshotList</code>
