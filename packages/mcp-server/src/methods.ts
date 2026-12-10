// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { McpOptions } from './options';

export type SdkMethod = {
  clientCallName: string;
  fullyQualifiedName: string;
  httpMethod?: 'get' | 'post' | 'put' | 'patch' | 'delete' | 'query';
  httpPath?: string;
};

export const sdkMethods: SdkMethod[] = [
  {
    clientCallName: 'client.user.get',
    fullyQualifiedName: 'user.get',
    httpMethod: 'get',
    httpPath: '/v1/user',
  },
  {
    clientCallName: 'client.user.security.get',
    fullyQualifiedName: 'user.security.get',
    httpMethod: 'get',
    httpPath: '/v1/user/security',
  },
  {
    clientCallName: 'client.user.security.update',
    fullyQualifiedName: 'user.security.update',
    httpMethod: 'patch',
    httpPath: '/v1/user/security',
  },
  {
    clientCallName: 'client.apiKeys.create',
    fullyQualifiedName: 'apiKeys.create',
    httpMethod: 'post',
    httpPath: '/v1/api_keys',
  },
  {
    clientCallName: 'client.apiKeys.get',
    fullyQualifiedName: 'apiKeys.get',
    httpMethod: 'get',
    httpPath: '/v1/api_keys/{api_key_id}',
  },
  {
    clientCallName: 'client.apiKeys.update',
    fullyQualifiedName: 'apiKeys.update',
    httpMethod: 'patch',
    httpPath: '/v1/api_keys/{api_key_id}',
  },
  {
    clientCallName: 'client.apiKeys.delete',
    fullyQualifiedName: 'apiKeys.delete',
    httpMethod: 'delete',
    httpPath: '/v1/api_keys/{api_key_id}',
  },
  {
    clientCallName: 'client.apiKeys.list',
    fullyQualifiedName: 'apiKeys.list',
    httpMethod: 'get',
    httpPath: '/v1/api_keys',
  },
  {
    clientCallName: 'client.operations.get',
    fullyQualifiedName: 'operations.get',
    httpMethod: 'get',
    httpPath: '/v1/operations/{operation_id}',
  },
  {
    clientCallName: 'client.operations.list',
    fullyQualifiedName: 'operations.list',
    httpMethod: 'get',
    httpPath: '/v1/operations',
  },
  {
    clientCallName: 'client.organizations.create',
    fullyQualifiedName: 'organizations.create',
    httpMethod: 'post',
    httpPath: '/v1/organizations',
  },
  {
    clientCallName: 'client.organizations.get',
    fullyQualifiedName: 'organizations.get',
    httpMethod: 'get',
    httpPath: '/v1/organizations/{organization_id}',
  },
  {
    clientCallName: 'client.organizations.update',
    fullyQualifiedName: 'organizations.update',
    httpMethod: 'patch',
    httpPath: '/v1/organizations/{organization_id}',
  },
  {
    clientCallName: 'client.organizations.list',
    fullyQualifiedName: 'organizations.list',
    httpMethod: 'get',
    httpPath: '/v1/organizations',
  },
  {
    clientCallName: 'client.organizations.leave',
    fullyQualifiedName: 'organizations.leave',
    httpMethod: 'post',
    httpPath: '/v1/organizations/{organization_id}/leave',
  },
  {
    clientCallName: 'client.organizations.memberships.get',
    fullyQualifiedName: 'organizations.memberships.get',
    httpMethod: 'get',
    httpPath: '/v1/organizations/{organization_id}/memberships/{membership_id}',
  },
  {
    clientCallName: 'client.organizations.memberships.me',
    fullyQualifiedName: 'organizations.memberships.me',
    httpMethod: 'get',
    httpPath: '/v1/organizations/{organization_id}/memberships/me',
  },
  {
    clientCallName: 'client.organizations.memberships.list',
    fullyQualifiedName: 'organizations.memberships.list',
    httpMethod: 'get',
    httpPath: '/v1/organizations/{organization_id}/memberships',
  },
  {
    clientCallName: 'client.organizations.memberships.update',
    fullyQualifiedName: 'organizations.memberships.update',
    httpMethod: 'patch',
    httpPath: '/v1/organizations/{organization_id}/memberships/{membership_id}',
  },
  {
    clientCallName: 'client.organizations.memberships.delete',
    fullyQualifiedName: 'organizations.memberships.delete',
    httpMethod: 'delete',
    httpPath: '/v1/organizations/{organization_id}/memberships/{membership_id}',
  },
  {
    clientCallName: 'client.organizations.memberships.invitations.create',
    fullyQualifiedName: 'organizations.memberships.invitations.create',
    httpMethod: 'post',
    httpPath: '/v1/organizations/{organization_id}/memberships/invitations',
  },
  {
    clientCallName: 'client.organizations.memberships.invitations.list',
    fullyQualifiedName: 'organizations.memberships.invitations.list',
    httpMethod: 'get',
    httpPath: '/v1/organizations/{organization_id}/memberships/invitations',
  },
  {
    clientCallName: 'client.organizations.memberships.invitations.resend',
    fullyQualifiedName: 'organizations.memberships.invitations.resend',
    httpMethod: 'post',
    httpPath: '/v1/organizations/{organization_id}/memberships/invitations/{invitation_id}/resend',
  },
  {
    clientCallName: 'client.organizations.memberships.invitations.delete',
    fullyQualifiedName: 'organizations.memberships.invitations.delete',
    httpMethod: 'delete',
    httpPath: '/v1/organizations/{organization_id}/memberships/invitations/{invitation_id}',
  },
  {
    clientCallName: 'client.organizations.address.create',
    fullyQualifiedName: 'organizations.address.create',
    httpMethod: 'post',
    httpPath: '/v1/organizations/{organization_id}/address',
  },
  {
    clientCallName: 'client.organizations.address.get',
    fullyQualifiedName: 'organizations.address.get',
    httpMethod: 'get',
    httpPath: '/v1/organizations/{organization_id}/address',
  },
  {
    clientCallName: 'client.organizations.address.update',
    fullyQualifiedName: 'organizations.address.update',
    httpMethod: 'patch',
    httpPath: '/v1/organizations/{organization_id}/address',
  },
  {
    clientCallName: 'client.organizations.billing.summary',
    fullyQualifiedName: 'organizations.billing.summary',
    httpMethod: 'get',
    httpPath: '/v1/organizations/{organization_id}/billing/summary',
  },
  {
    clientCallName: 'client.organizations.billing.cost',
    fullyQualifiedName: 'organizations.billing.cost',
    httpMethod: 'get',
    httpPath: '/v1/organizations/{organization_id}/billing/cost',
  },
  {
    clientCallName: 'client.organizations.billing.history',
    fullyQualifiedName: 'organizations.billing.history',
    httpMethod: 'get',
    httpPath: '/v1/organizations/{organization_id}/billing/history',
  },
  {
    clientCallName: 'client.organizations.billing.topUp',
    fullyQualifiedName: 'organizations.billing.topUp',
    httpMethod: 'post',
    httpPath: '/v1/organizations/{organization_id}/billing/topup',
  },
  {
    clientCallName: 'client.organizations.billing.recharge',
    fullyQualifiedName: 'organizations.billing.recharge',
    httpMethod: 'post',
    httpPath: '/v1/organizations/{organization_id}/billing/recharge',
  },
  {
    clientCallName: 'client.organizations.billing.statements',
    fullyQualifiedName: 'organizations.billing.statements',
    httpMethod: 'get',
    httpPath: '/v1/organizations/{organization_id}/billing/statements',
  },
  {
    clientCallName: 'client.organizations.billing.rechargePolicy.get',
    fullyQualifiedName: 'organizations.billing.rechargePolicy.get',
    httpMethod: 'get',
    httpPath: '/v1/organizations/{organization_id}/billing/recharge_policy',
  },
  {
    clientCallName: 'client.organizations.billing.rechargePolicy.update',
    fullyQualifiedName: 'organizations.billing.rechargePolicy.update',
    httpMethod: 'patch',
    httpPath: '/v1/organizations/{organization_id}/billing/recharge_policy',
  },
  {
    clientCallName: 'client.quotas.get',
    fullyQualifiedName: 'quotas.get',
    httpMethod: 'get',
    httpPath: '/v1/quotas/{region}',
  },
  {
    clientCallName: 'client.quotas.list',
    fullyQualifiedName: 'quotas.list',
    httpMethod: 'get',
    httpPath: '/v1/quotas',
  },
  {
    clientCallName: 'client.quotas.requests.create',
    fullyQualifiedName: 'quotas.requests.create',
    httpMethod: 'post',
    httpPath: '/v1/quotas/requests',
  },
  {
    clientCallName: 'client.quotas.requests.get',
    fullyQualifiedName: 'quotas.requests.get',
    httpMethod: 'get',
    httpPath: '/v1/quotas/requests/{request_id}',
  },
  {
    clientCallName: 'client.quotas.requests.list',
    fullyQualifiedName: 'quotas.requests.list',
    httpMethod: 'get',
    httpPath: '/v1/quotas/requests',
  },
  {
    clientCallName: 'client.quotas.requests.cancel',
    fullyQualifiedName: 'quotas.requests.cancel',
    httpMethod: 'post',
    httpPath: '/v1/quotas/requests/{request_id}/cancel',
  },
  {
    clientCallName: 'client.usage.get',
    fullyQualifiedName: 'usage.get',
    httpMethod: 'get',
    httpPath: '/v1/usage/{resource_id}',
  },
  {
    clientCallName: 'client.usage.list',
    fullyQualifiedName: 'usage.list',
    httpMethod: 'get',
    httpPath: '/v1/usage',
  },
  {
    clientCallName: 'client.auditLogs.get',
    fullyQualifiedName: 'auditLogs.get',
    httpMethod: 'get',
    httpPath: '/v1/audit_logs/{audit_log_id}',
  },
  {
    clientCallName: 'client.auditLogs.list',
    fullyQualifiedName: 'auditLogs.list',
    httpMethod: 'get',
    httpPath: '/v1/audit_logs',
  },
  {
    clientCallName: 'client.projects.create',
    fullyQualifiedName: 'projects.create',
    httpMethod: 'post',
    httpPath: '/v1/projects',
  },
  {
    clientCallName: 'client.projects.get',
    fullyQualifiedName: 'projects.get',
    httpMethod: 'get',
    httpPath: '/v1/projects/{project_id}',
  },
  {
    clientCallName: 'client.projects.update',
    fullyQualifiedName: 'projects.update',
    httpMethod: 'patch',
    httpPath: '/v1/projects/{project_id}',
  },
  {
    clientCallName: 'client.projects.delete',
    fullyQualifiedName: 'projects.delete',
    httpMethod: 'delete',
    httpPath: '/v1/projects/{project_id}',
  },
  {
    clientCallName: 'client.projects.list',
    fullyQualifiedName: 'projects.list',
    httpMethod: 'get',
    httpPath: '/v1/projects',
  },
  {
    clientCallName: 'client.regions.get',
    fullyQualifiedName: 'regions.get',
    httpMethod: 'get',
    httpPath: '/v1/regions/{name}',
  },
  {
    clientCallName: 'client.regions.list',
    fullyQualifiedName: 'regions.list',
    httpMethod: 'get',
    httpPath: '/v1/regions',
  },
  {
    clientCallName: 'client.instanceTypes.get',
    fullyQualifiedName: 'instanceTypes.get',
    httpMethod: 'get',
    httpPath: '/v1/instance_types/{region}/{name}',
  },
  {
    clientCallName: 'client.instanceTypes.list',
    fullyQualifiedName: 'instanceTypes.list',
    httpMethod: 'get',
    httpPath: '/v1/instance_types',
  },
  {
    clientCallName: 'client.compute.vms.create',
    fullyQualifiedName: 'compute.vms.create',
    httpMethod: 'post',
    httpPath: '/v1/compute/vms',
  },
  {
    clientCallName: 'client.compute.vms.get',
    fullyQualifiedName: 'compute.vms.get',
    httpMethod: 'get',
    httpPath: '/v1/compute/vms/{vm_id}',
  },
  {
    clientCallName: 'client.compute.vms.update',
    fullyQualifiedName: 'compute.vms.update',
    httpMethod: 'patch',
    httpPath: '/v1/compute/vms/{vm_id}',
  },
  {
    clientCallName: 'client.compute.vms.delete',
    fullyQualifiedName: 'compute.vms.delete',
    httpMethod: 'delete',
    httpPath: '/v1/compute/vms/{vm_id}',
  },
  {
    clientCallName: 'client.compute.vms.list',
    fullyQualifiedName: 'compute.vms.list',
    httpMethod: 'get',
    httpPath: '/v1/compute/vms',
  },
  {
    clientCallName: 'client.compute.vms.restart',
    fullyQualifiedName: 'compute.vms.restart',
    httpMethod: 'post',
    httpPath: '/v1/compute/vms/{vm_id}/restart',
  },
  {
    clientCallName: 'client.compute.vms.availability.create',
    fullyQualifiedName: 'compute.vms.availability.create',
    httpMethod: 'post',
    httpPath: '/v1/compute/vms/availability',
  },
  {
    clientCallName: 'client.compute.vms.availability.update',
    fullyQualifiedName: 'compute.vms.availability.update',
    httpMethod: 'patch',
    httpPath: '/v1/compute/vms/{vm_id}/availability',
  },
  {
    clientCallName: 'client.compute.vms.cost.create',
    fullyQualifiedName: 'compute.vms.cost.create',
    httpMethod: 'post',
    httpPath: '/v1/compute/vms/cost',
  },
  {
    clientCallName: 'client.compute.vms.cost.update',
    fullyQualifiedName: 'compute.vms.cost.update',
    httpMethod: 'patch',
    httpPath: '/v1/compute/vms/{vm_id}/cost',
  },
  {
    clientCallName: 'client.compute.vms.volumes.list',
    fullyQualifiedName: 'compute.vms.volumes.list',
    httpMethod: 'get',
    httpPath: '/v1/compute/vms/{vm_id}/volumes',
  },
  {
    clientCallName: 'client.compute.vms.osImages.list',
    fullyQualifiedName: 'compute.vms.osImages.list',
    httpMethod: 'get',
    httpPath: '/v1/compute/vms/os_images',
  },
  {
    clientCallName: 'client.compute.vms.metrics.list',
    fullyQualifiedName: 'compute.vms.metrics.list',
    httpMethod: 'get',
    httpPath: '/v1/compute/vms/{vm_id}/metrics',
  },
  {
    clientCallName: 'client.compute.vms.metricDescriptors.list',
    fullyQualifiedName: 'compute.vms.metricDescriptors.list',
    httpMethod: 'get',
    httpPath: '/v1/compute/metric_descriptors',
  },
  {
    clientCallName: 'client.compute.volumes.create',
    fullyQualifiedName: 'compute.volumes.create',
    httpMethod: 'post',
    httpPath: '/v1/compute/volumes',
  },
  {
    clientCallName: 'client.compute.volumes.get',
    fullyQualifiedName: 'compute.volumes.get',
    httpMethod: 'get',
    httpPath: '/v1/compute/volumes/{volume_id}',
  },
  {
    clientCallName: 'client.compute.volumes.update',
    fullyQualifiedName: 'compute.volumes.update',
    httpMethod: 'patch',
    httpPath: '/v1/compute/volumes/{volume_id}',
  },
  {
    clientCallName: 'client.compute.volumes.delete',
    fullyQualifiedName: 'compute.volumes.delete',
    httpMethod: 'delete',
    httpPath: '/v1/compute/volumes/{volume_id}',
  },
  {
    clientCallName: 'client.compute.volumes.list',
    fullyQualifiedName: 'compute.volumes.list',
    httpMethod: 'get',
    httpPath: '/v1/compute/volumes',
  },
  {
    clientCallName: 'client.compute.volumes.attach',
    fullyQualifiedName: 'compute.volumes.attach',
    httpMethod: 'post',
    httpPath: '/v1/compute/volumes/{volume_id}/attach',
  },
  {
    clientCallName: 'client.compute.volumes.detach',
    fullyQualifiedName: 'compute.volumes.detach',
    httpMethod: 'post',
    httpPath: '/v1/compute/volumes/{volume_id}/detach',
  },
  {
    clientCallName: 'client.compute.volumes.availability.create',
    fullyQualifiedName: 'compute.volumes.availability.create',
    httpMethod: 'post',
    httpPath: '/v1/compute/volumes/availability',
  },
  {
    clientCallName: 'client.compute.volumes.availability.update',
    fullyQualifiedName: 'compute.volumes.availability.update',
    httpMethod: 'patch',
    httpPath: '/v1/compute/volumes/{volume_id}/availability',
  },
  {
    clientCallName: 'client.compute.volumes.cost.create',
    fullyQualifiedName: 'compute.volumes.cost.create',
    httpMethod: 'post',
    httpPath: '/v1/compute/volumes/cost',
  },
  {
    clientCallName: 'client.compute.volumes.cost.update',
    fullyQualifiedName: 'compute.volumes.cost.update',
    httpMethod: 'patch',
    httpPath: '/v1/compute/volumes/{volume_id}/cost',
  },
  {
    clientCallName: 'client.compute.volumes.snapshots.create',
    fullyQualifiedName: 'compute.volumes.snapshots.create',
    httpMethod: 'post',
    httpPath: '/v1/compute/volumes/{volume_id}/snapshots',
  },
  {
    clientCallName: 'client.compute.volumes.snapshots.get',
    fullyQualifiedName: 'compute.volumes.snapshots.get',
    httpMethod: 'get',
    httpPath: '/v1/compute/volumes/{volume_id}/snapshots/{snapshot_id}',
  },
  {
    clientCallName: 'client.compute.volumes.snapshots.delete',
    fullyQualifiedName: 'compute.volumes.snapshots.delete',
    httpMethod: 'delete',
    httpPath: '/v1/compute/volumes/{volume_id}/snapshots/{snapshot_id}',
  },
  {
    clientCallName: 'client.compute.volumes.snapshots.list',
    fullyQualifiedName: 'compute.volumes.snapshots.list',
    httpMethod: 'get',
    httpPath: '/v1/compute/volumes/{volume_id}/snapshots',
  },
  {
    clientCallName: 'client.networking.vpcs.create',
    fullyQualifiedName: 'networking.vpcs.create',
    httpMethod: 'post',
    httpPath: '/v1/networking/vpcs',
  },
  {
    clientCallName: 'client.networking.vpcs.get',
    fullyQualifiedName: 'networking.vpcs.get',
    httpMethod: 'get',
    httpPath: '/v1/networking/vpcs/{vpc_id}',
  },
  {
    clientCallName: 'client.networking.vpcs.update',
    fullyQualifiedName: 'networking.vpcs.update',
    httpMethod: 'patch',
    httpPath: '/v1/networking/vpcs/{vpc_id}',
  },
  {
    clientCallName: 'client.networking.vpcs.delete',
    fullyQualifiedName: 'networking.vpcs.delete',
    httpMethod: 'delete',
    httpPath: '/v1/networking/vpcs/{vpc_id}',
  },
  {
    clientCallName: 'client.networking.vpcs.list',
    fullyQualifiedName: 'networking.vpcs.list',
    httpMethod: 'get',
    httpPath: '/v1/networking/vpcs',
  },
  {
    clientCallName: 'client.networking.vpcs.availability.create',
    fullyQualifiedName: 'networking.vpcs.availability.create',
    httpMethod: 'post',
    httpPath: '/v1/networking/vpcs/availability',
  },
  {
    clientCallName: 'client.networking.vpcs.availability.update',
    fullyQualifiedName: 'networking.vpcs.availability.update',
    httpMethod: 'patch',
    httpPath: '/v1/networking/vpcs/{vpc_id}/availability',
  },
  {
    clientCallName: 'client.networking.vpcs.cost.create',
    fullyQualifiedName: 'networking.vpcs.cost.create',
    httpMethod: 'post',
    httpPath: '/v1/networking/vpcs/cost',
  },
  {
    clientCallName: 'client.networking.vpcs.cost.update',
    fullyQualifiedName: 'networking.vpcs.cost.update',
    httpMethod: 'patch',
    httpPath: '/v1/networking/vpcs/{vpc_id}/cost',
  },
  {
    clientCallName: 'client.networking.firewallRules.create',
    fullyQualifiedName: 'networking.firewallRules.create',
    httpMethod: 'post',
    httpPath: '/v1/networking/vpcs/{vpc_id}/firewall_rules',
  },
  {
    clientCallName: 'client.networking.firewallRules.get',
    fullyQualifiedName: 'networking.firewallRules.get',
    httpMethod: 'get',
    httpPath: '/v1/networking/vpcs/{vpc_id}/firewall_rules/{firewall_rule_id}',
  },
  {
    clientCallName: 'client.networking.firewallRules.update',
    fullyQualifiedName: 'networking.firewallRules.update',
    httpMethod: 'patch',
    httpPath: '/v1/networking/vpcs/{vpc_id}/firewall_rules/{firewall_rule_id}',
  },
  {
    clientCallName: 'client.networking.firewallRules.delete',
    fullyQualifiedName: 'networking.firewallRules.delete',
    httpMethod: 'delete',
    httpPath: '/v1/networking/vpcs/{vpc_id}/firewall_rules/{firewall_rule_id}',
  },
  {
    clientCallName: 'client.networking.firewallRules.list',
    fullyQualifiedName: 'networking.firewallRules.list',
    httpMethod: 'get',
    httpPath: '/v1/networking/vpcs/{vpc_id}/firewall_rules',
  },
  {
    clientCallName: 'client.rpcNodes.flex.create',
    fullyQualifiedName: 'rpcNodes.flex.create',
    httpMethod: 'post',
    httpPath: '/v1/rpc_nodes/flex',
  },
  {
    clientCallName: 'client.rpcNodes.flex.get',
    fullyQualifiedName: 'rpcNodes.flex.get',
    httpMethod: 'get',
    httpPath: '/v1/rpc_nodes/flex/{node_id}',
  },
  {
    clientCallName: 'client.rpcNodes.flex.update',
    fullyQualifiedName: 'rpcNodes.flex.update',
    httpMethod: 'patch',
    httpPath: '/v1/rpc_nodes/flex/{node_id}',
  },
  {
    clientCallName: 'client.rpcNodes.flex.delete',
    fullyQualifiedName: 'rpcNodes.flex.delete',
    httpMethod: 'delete',
    httpPath: '/v1/rpc_nodes/flex/{node_id}',
  },
  {
    clientCallName: 'client.rpcNodes.flex.list',
    fullyQualifiedName: 'rpcNodes.flex.list',
    httpMethod: 'get',
    httpPath: '/v1/rpc_nodes/flex',
  },
  {
    clientCallName: 'client.rpcNodes.flex.blockchains.list',
    fullyQualifiedName: 'rpcNodes.flex.blockchains.list',
    httpMethod: 'get',
    httpPath: '/v1/rpc_nodes/flex/blockchains',
  },
  {
    clientCallName: 'client.rpcNodes.dedicated.get',
    fullyQualifiedName: 'rpcNodes.dedicated.get',
    httpMethod: 'get',
    httpPath: '/v1/rpc_nodes/dedicated/{node_id}',
  },
  {
    clientCallName: 'client.rpcNodes.dedicated.list',
    fullyQualifiedName: 'rpcNodes.dedicated.list',
    httpMethod: 'get',
    httpPath: '/v1/rpc_nodes/dedicated',
  },
  {
    clientCallName: 'client.rpcNodes.dedicated.blockchains.list',
    fullyQualifiedName: 'rpcNodes.dedicated.blockchains.list',
    httpMethod: 'get',
    httpPath: '/v1/rpc_nodes/dedicated/blockchains',
  },
  {
    clientCallName: 'client.nks.kubernetesVersions.list',
    fullyQualifiedName: 'nks.kubernetesVersions.list',
    httpMethod: 'get',
    httpPath: '/v1/nks/kubernetes_versions',
  },
  {
    clientCallName: 'client.nks.clusters.create',
    fullyQualifiedName: 'nks.clusters.create',
    httpMethod: 'post',
    httpPath: '/v1/nks/clusters',
  },
  {
    clientCallName: 'client.nks.clusters.get',
    fullyQualifiedName: 'nks.clusters.get',
    httpMethod: 'get',
    httpPath: '/v1/nks/clusters/{cluster_id}',
  },
  {
    clientCallName: 'client.nks.clusters.update',
    fullyQualifiedName: 'nks.clusters.update',
    httpMethod: 'patch',
    httpPath: '/v1/nks/clusters/{cluster_id}',
  },
  {
    clientCallName: 'client.nks.clusters.delete',
    fullyQualifiedName: 'nks.clusters.delete',
    httpMethod: 'delete',
    httpPath: '/v1/nks/clusters/{cluster_id}',
  },
  {
    clientCallName: 'client.nks.clusters.list',
    fullyQualifiedName: 'nks.clusters.list',
    httpMethod: 'get',
    httpPath: '/v1/nks/clusters',
  },
  {
    clientCallName: 'client.nks.clusters.availability.create',
    fullyQualifiedName: 'nks.clusters.availability.create',
    httpMethod: 'post',
    httpPath: '/v1/nks/clusters/availability',
  },
  {
    clientCallName: 'client.nks.clusters.availability.update',
    fullyQualifiedName: 'nks.clusters.availability.update',
    httpMethod: 'patch',
    httpPath: '/v1/nks/clusters/{cluster_id}/availability',
  },
  {
    clientCallName: 'client.nks.clusters.cost.create',
    fullyQualifiedName: 'nks.clusters.cost.create',
    httpMethod: 'post',
    httpPath: '/v1/nks/clusters/cost',
  },
  {
    clientCallName: 'client.nks.clusters.cost.update',
    fullyQualifiedName: 'nks.clusters.cost.update',
    httpMethod: 'patch',
    httpPath: '/v1/nks/clusters/{cluster_id}/cost',
  },
  {
    clientCallName: 'client.nks.clusters.persistentVolumeClaims.get',
    fullyQualifiedName: 'nks.clusters.persistentVolumeClaims.get',
    httpMethod: 'get',
    httpPath: '/v1/nks/clusters/{cluster_id}/persistent_volume_claims/{persistent_volume_claim_id}',
  },
  {
    clientCallName: 'client.nks.clusters.persistentVolumeClaims.list',
    fullyQualifiedName: 'nks.clusters.persistentVolumeClaims.list',
    httpMethod: 'get',
    httpPath: '/v1/nks/clusters/{cluster_id}/persistent_volume_claims',
  },
  {
    clientCallName: 'client.nks.clusters.kubeconfig.get',
    fullyQualifiedName: 'nks.clusters.kubeconfig.get',
    httpMethod: 'get',
    httpPath: '/v1/nks/clusters/{cluster_id}/kubeconfig',
  },
  {
    clientCallName: 'client.nks.clusters.controllers.get',
    fullyQualifiedName: 'nks.clusters.controllers.get',
    httpMethod: 'get',
    httpPath: '/v1/nks/clusters/{cluster_id}/controllers/{controller_id}',
  },
  {
    clientCallName: 'client.nks.clusters.controllers.list',
    fullyQualifiedName: 'nks.clusters.controllers.list',
    httpMethod: 'get',
    httpPath: '/v1/nks/clusters/{cluster_id}/controllers',
  },
  {
    clientCallName: 'client.nks.clusters.controllers.volumes.get',
    fullyQualifiedName: 'nks.clusters.controllers.volumes.get',
    httpMethod: 'get',
    httpPath: '/v1/nks/clusters/{cluster_id}/controllers/{controller_id}/volumes/{volume_id}',
  },
  {
    clientCallName: 'client.nks.clusters.controllers.volumes.list',
    fullyQualifiedName: 'nks.clusters.controllers.volumes.list',
    httpMethod: 'get',
    httpPath: '/v1/nks/clusters/{cluster_id}/controllers/{controller_id}/volumes',
  },
  {
    clientCallName: 'client.nks.clusters.loadBalancers.get',
    fullyQualifiedName: 'nks.clusters.loadBalancers.get',
    httpMethod: 'get',
    httpPath: '/v1/nks/clusters/{cluster_id}/load_balancers/{load_balancer_id}',
  },
  {
    clientCallName: 'client.nks.clusters.loadBalancers.update',
    fullyQualifiedName: 'nks.clusters.loadBalancers.update',
    httpMethod: 'patch',
    httpPath: '/v1/nks/clusters/{cluster_id}/load_balancers/{load_balancer_id}',
  },
  {
    clientCallName: 'client.nks.clusters.loadBalancers.list',
    fullyQualifiedName: 'nks.clusters.loadBalancers.list',
    httpMethod: 'get',
    httpPath: '/v1/nks/clusters/{cluster_id}/load_balancers',
  },
  {
    clientCallName: 'client.nks.clusters.pools.create',
    fullyQualifiedName: 'nks.clusters.pools.create',
    httpMethod: 'post',
    httpPath: '/v1/nks/clusters/{cluster_id}/pools',
  },
  {
    clientCallName: 'client.nks.clusters.pools.get',
    fullyQualifiedName: 'nks.clusters.pools.get',
    httpMethod: 'get',
    httpPath: '/v1/nks/clusters/{cluster_id}/pools/{pool_id}',
  },
  {
    clientCallName: 'client.nks.clusters.pools.update',
    fullyQualifiedName: 'nks.clusters.pools.update',
    httpMethod: 'patch',
    httpPath: '/v1/nks/clusters/{cluster_id}/pools/{pool_id}',
  },
  {
    clientCallName: 'client.nks.clusters.pools.delete',
    fullyQualifiedName: 'nks.clusters.pools.delete',
    httpMethod: 'delete',
    httpPath: '/v1/nks/clusters/{cluster_id}/pools/{pool_id}',
  },
  {
    clientCallName: 'client.nks.clusters.pools.list',
    fullyQualifiedName: 'nks.clusters.pools.list',
    httpMethod: 'get',
    httpPath: '/v1/nks/clusters/{cluster_id}/pools',
  },
  {
    clientCallName: 'client.nks.clusters.pools.availability.create',
    fullyQualifiedName: 'nks.clusters.pools.availability.create',
    httpMethod: 'post',
    httpPath: '/v1/nks/clusters/{cluster_id}/pools/availability',
  },
  {
    clientCallName: 'client.nks.clusters.pools.availability.update',
    fullyQualifiedName: 'nks.clusters.pools.availability.update',
    httpMethod: 'patch',
    httpPath: '/v1/nks/clusters/{cluster_id}/pools/{pool_id}/availability',
  },
  {
    clientCallName: 'client.nks.clusters.pools.cost.create',
    fullyQualifiedName: 'nks.clusters.pools.cost.create',
    httpMethod: 'post',
    httpPath: '/v1/nks/clusters/{cluster_id}/pools/cost',
  },
  {
    clientCallName: 'client.nks.clusters.pools.cost.update',
    fullyQualifiedName: 'nks.clusters.pools.cost.update',
    httpMethod: 'patch',
    httpPath: '/v1/nks/clusters/{cluster_id}/pools/{pool_id}/cost',
  },
  {
    clientCallName: 'client.nks.clusters.pools.nodes.get',
    fullyQualifiedName: 'nks.clusters.pools.nodes.get',
    httpMethod: 'get',
    httpPath: '/v1/nks/clusters/{cluster_id}/pools/{pool_id}/nodes/{node_id}',
  },
  {
    clientCallName: 'client.nks.clusters.pools.nodes.delete',
    fullyQualifiedName: 'nks.clusters.pools.nodes.delete',
    httpMethod: 'delete',
    httpPath: '/v1/nks/clusters/{cluster_id}/pools/{pool_id}/nodes/{node_id}',
  },
  {
    clientCallName: 'client.nks.clusters.pools.nodes.list',
    fullyQualifiedName: 'nks.clusters.pools.nodes.list',
    httpMethod: 'get',
    httpPath: '/v1/nks/clusters/{cluster_id}/pools/{pool_id}/nodes',
  },
  {
    clientCallName: 'client.nks.clusters.pools.nodes.volumes.get',
    fullyQualifiedName: 'nks.clusters.pools.nodes.volumes.get',
    httpMethod: 'get',
    httpPath: '/v1/nks/clusters/{cluster_id}/pools/{pool_id}/nodes/{node_id}/volumes/{volume_id}',
  },
  {
    clientCallName: 'client.nks.clusters.pools.nodes.volumes.list',
    fullyQualifiedName: 'nks.clusters.pools.nodes.volumes.list',
    httpMethod: 'get',
    httpPath: '/v1/nks/clusters/{cluster_id}/pools/{pool_id}/nodes/{node_id}/volumes',
  },
  {
    clientCallName: 'client.nks.clusters.pools.volumes.list',
    fullyQualifiedName: 'nks.clusters.pools.volumes.list',
    httpMethod: 'get',
    httpPath: '/v1/nks/clusters/{cluster_id}/pools/{pool_id}/volumes',
  },
  {
    clientCallName: 'client.sandboxClusters.create',
    fullyQualifiedName: 'sandboxClusters.create',
    httpMethod: 'post',
    httpPath: '/v1/sandbox_clusters',
  },
  {
    clientCallName: 'client.sandboxClusters.get',
    fullyQualifiedName: 'sandboxClusters.get',
    httpMethod: 'get',
    httpPath: '/v1/sandbox_clusters/{sandbox_cluster_id}',
  },
  {
    clientCallName: 'client.sandboxClusters.update',
    fullyQualifiedName: 'sandboxClusters.update',
    httpMethod: 'patch',
    httpPath: '/v1/sandbox_clusters/{sandbox_cluster_id}',
  },
  {
    clientCallName: 'client.sandboxClusters.delete',
    fullyQualifiedName: 'sandboxClusters.delete',
    httpMethod: 'delete',
    httpPath: '/v1/sandbox_clusters/{sandbox_cluster_id}',
  },
  {
    clientCallName: 'client.sandboxClusters.list',
    fullyQualifiedName: 'sandboxClusters.list',
    httpMethod: 'get',
    httpPath: '/v1/sandbox_clusters',
  },
  {
    clientCallName: 'client.sandboxClusters.cost.create',
    fullyQualifiedName: 'sandboxClusters.cost.create',
    httpMethod: 'post',
    httpPath: '/v1/sandbox_clusters/cost',
  },
  {
    clientCallName: 'client.sandboxVMs.create',
    fullyQualifiedName: 'sandboxVMs.create',
    httpMethod: 'post',
    httpPath: '/v1/sandbox_vms',
  },
  {
    clientCallName: 'client.sandboxVMs.get',
    fullyQualifiedName: 'sandboxVMs.get',
    httpMethod: 'get',
    httpPath: '/v1/sandbox_vms/{sandbox_vm_id}',
  },
  {
    clientCallName: 'client.sandboxVMs.update',
    fullyQualifiedName: 'sandboxVMs.update',
    httpMethod: 'patch',
    httpPath: '/v1/sandbox_vms/{sandbox_vm_id}',
  },
  {
    clientCallName: 'client.sandboxVMs.delete',
    fullyQualifiedName: 'sandboxVMs.delete',
    httpMethod: 'delete',
    httpPath: '/v1/sandbox_vms/{sandbox_vm_id}',
  },
  {
    clientCallName: 'client.sandboxVMs.list',
    fullyQualifiedName: 'sandboxVMs.list',
    httpMethod: 'get',
    httpPath: '/v1/sandbox_vms',
  },
  {
    clientCallName: 'client.sandboxVMs.pause',
    fullyQualifiedName: 'sandboxVMs.pause',
    httpMethod: 'post',
    httpPath: '/v1/sandbox_vms/{sandbox_vm_id}/pause',
  },
  {
    clientCallName: 'client.sandboxVMs.resume',
    fullyQualifiedName: 'sandboxVMs.resume',
    httpMethod: 'post',
    httpPath: '/v1/sandbox_vms/{sandbox_vm_id}/resume',
  },
  {
    clientCallName: 'client.sandboxVMs.restart',
    fullyQualifiedName: 'sandboxVMs.restart',
    httpMethod: 'post',
    httpPath: '/v1/sandbox_vms/{sandbox_vm_id}/restart',
  },
  {
    clientCallName: 'client.sandboxVMs.cost.create',
    fullyQualifiedName: 'sandboxVMs.cost.create',
    httpMethod: 'post',
    httpPath: '/v1/sandbox_vms/cost',
  },
  {
    clientCallName: 'client.storage.buckets.create',
    fullyQualifiedName: 'storage.buckets.create',
    httpMethod: 'post',
    httpPath: '/v1/storage/buckets',
  },
  {
    clientCallName: 'client.storage.buckets.get',
    fullyQualifiedName: 'storage.buckets.get',
    httpMethod: 'get',
    httpPath: '/v1/storage/buckets/{bucket_id}',
  },
  {
    clientCallName: 'client.storage.buckets.update',
    fullyQualifiedName: 'storage.buckets.update',
    httpMethod: 'patch',
    httpPath: '/v1/storage/buckets/{bucket_id}',
  },
  {
    clientCallName: 'client.storage.buckets.delete',
    fullyQualifiedName: 'storage.buckets.delete',
    httpMethod: 'delete',
    httpPath: '/v1/storage/buckets/{bucket_id}',
  },
  {
    clientCallName: 'client.storage.buckets.list',
    fullyQualifiedName: 'storage.buckets.list',
    httpMethod: 'get',
    httpPath: '/v1/storage/buckets',
  },
  {
    clientCallName: 'client.storage.buckets.availability.create',
    fullyQualifiedName: 'storage.buckets.availability.create',
    httpMethod: 'post',
    httpPath: '/v1/storage/buckets/availability',
  },
  {
    clientCallName: 'client.storage.buckets.cost.create',
    fullyQualifiedName: 'storage.buckets.cost.create',
    httpMethod: 'post',
    httpPath: '/v1/storage/buckets/cost',
  },
  {
    clientCallName: 'client.storage.keys.create',
    fullyQualifiedName: 'storage.keys.create',
    httpMethod: 'post',
    httpPath: '/v1/storage/keys',
  },
  {
    clientCallName: 'client.storage.keys.get',
    fullyQualifiedName: 'storage.keys.get',
    httpMethod: 'get',
    httpPath: '/v1/storage/keys/{key_id}',
  },
  {
    clientCallName: 'client.storage.keys.update',
    fullyQualifiedName: 'storage.keys.update',
    httpMethod: 'patch',
    httpPath: '/v1/storage/keys/{key_id}',
  },
  {
    clientCallName: 'client.storage.keys.delete',
    fullyQualifiedName: 'storage.keys.delete',
    httpMethod: 'delete',
    httpPath: '/v1/storage/keys/{key_id}',
  },
  {
    clientCallName: 'client.storage.keys.list',
    fullyQualifiedName: 'storage.keys.list',
    httpMethod: 'get',
    httpPath: '/v1/storage/keys',
  },
];

function allowedMethodsForCodeTool(options: McpOptions | undefined): SdkMethod[] | undefined {
  if (!options) {
    return undefined;
  }

  let allowedMethods: SdkMethod[];

  if (options.codeAllowHttpGets || options.codeAllowedMethods) {
    // Start with nothing allowed and then add into it from options
    let allowedMethodsSet = new Set<SdkMethod>();

    if (options.codeAllowHttpGets) {
      // Add all methods that map to an HTTP GET
      sdkMethods
        .filter((method) => method.httpMethod === 'get')
        .forEach((method) => allowedMethodsSet.add(method));
    }

    if (options.codeAllowedMethods) {
      // Add all methods that match any of the allowed regexps
      const allowedRegexps = options.codeAllowedMethods.map((pattern) => {
        try {
          return new RegExp(pattern);
        } catch (e) {
          throw new Error(
            `Invalid regex pattern for allowed method: "${pattern}": ${e instanceof Error ? e.message : e}`,
          );
        }
      });

      sdkMethods
        .filter((method) => allowedRegexps.some((regexp) => regexp.test(method.fullyQualifiedName)))
        .forEach((method) => allowedMethodsSet.add(method));
    }

    allowedMethods = Array.from(allowedMethodsSet);
  } else {
    // Start with everything allowed
    allowedMethods = [...sdkMethods];
  }

  if (options.codeBlockedMethods) {
    // Filter down based on blocked regexps
    const blockedRegexps = options.codeBlockedMethods.map((pattern) => {
      try {
        return new RegExp(pattern);
      } catch (e) {
        throw new Error(
          `Invalid regex pattern for blocked method: "${pattern}": ${e instanceof Error ? e.message : e}`,
        );
      }
    });

    allowedMethods = allowedMethods.filter(
      (method) => !blockedRegexps.some((regexp) => regexp.test(method.fullyQualifiedName)),
    );
  }

  return allowedMethods;
}

export function blockedMethodsForCodeTool(options: McpOptions | undefined): SdkMethod[] | undefined {
  const allowedMethods = allowedMethodsForCodeTool(options);
  if (!allowedMethods) {
    return undefined;
  }

  const allowedSet = new Set(allowedMethods.map((method) => method.fullyQualifiedName));

  // Return any methods that are not explicitly allowed
  return sdkMethods.filter((method) => !allowedSet.has(method.fullyQualifiedName));
}
