// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import path from 'node:path';
import util from 'node:util';
import Fuse from 'fuse.js';
import ts from 'typescript';
import { WorkerOutput } from './code-tool-types';
import { NirvanaLabs, ClientOptions } from '@nirvana-labs/nirvana';

async function tseval(code: string) {
  return import('data:application/typescript;charset=utf-8;base64,' + Buffer.from(code).toString('base64'));
}

function getRunFunctionSource(code: string): {
  type: 'declaration' | 'expression';
  client: string | undefined;
  code: string;
} | null {
  const sourceFile = ts.createSourceFile('code.ts', code, ts.ScriptTarget.Latest, true);
  const printer = ts.createPrinter();

  for (const statement of sourceFile.statements) {
    // Check for top-level function declarations
    if (ts.isFunctionDeclaration(statement)) {
      if (statement.name?.text === 'run') {
        return {
          type: 'declaration',
          client: statement.parameters[0]?.name.getText(),
          code: printer.printNode(ts.EmitHint.Unspecified, statement.body!, sourceFile),
        };
      }
    }

    // Check for variable declarations: const run = () => {} or const run = function() {}
    if (ts.isVariableStatement(statement)) {
      for (const declaration of statement.declarationList.declarations) {
        if (
          ts.isIdentifier(declaration.name) &&
          declaration.name.text === 'run' &&
          // Check if it's initialized with a function
          declaration.initializer &&
          (ts.isFunctionExpression(declaration.initializer) || ts.isArrowFunction(declaration.initializer))
        ) {
          return {
            type: 'expression',
            client: declaration.initializer.parameters[0]?.name.getText(),
            code: printer.printNode(ts.EmitHint.Unspecified, declaration.initializer, sourceFile),
          };
        }
      }
    }
  }

  return null;
}

function getTSDiagnostics(code: string): string[] {
  const functionSource = getRunFunctionSource(code)!;
  const codeWithImport = [
    'import { NirvanaLabs } from "@nirvana-labs/nirvana";',
    functionSource.type === 'declaration' ?
      `async function run(${functionSource.client}: NirvanaLabs)`
    : `const run: (${functionSource.client}: NirvanaLabs) => Promise<unknown> =`,
    functionSource.code,
  ].join('\n');
  const sourcePath = path.resolve('code.ts');
  const ast = ts.createSourceFile(sourcePath, codeWithImport, ts.ScriptTarget.Latest, true);
  const options = ts.getDefaultCompilerOptions();
  options.target = ts.ScriptTarget.Latest;
  options.module = ts.ModuleKind.NodeNext;
  options.moduleResolution = ts.ModuleResolutionKind.NodeNext;
  const host = ts.createCompilerHost(options, true);
  const newHost: typeof host = {
    ...host,
    getSourceFile: (...args) => {
      if (path.resolve(args[0]) === sourcePath) {
        return ast;
      }
      return host.getSourceFile(...args);
    },
    readFile: (...args) => {
      if (path.resolve(args[0]) === sourcePath) {
        return codeWithImport;
      }
      return host.readFile(...args);
    },
    fileExists: (...args) => {
      if (path.resolve(args[0]) === sourcePath) {
        return true;
      }
      return host.fileExists(...args);
    },
  };
  const program = ts.createProgram({
    options,
    rootNames: [sourcePath],
    host: newHost,
  });
  const diagnostics = ts.getPreEmitDiagnostics(program, ast);
  return diagnostics.map((d) => {
    const message = ts.flattenDiagnosticMessageText(d.messageText, '\n');
    if (!d.file || !d.start) return `- ${message}`;
    const { line: lineNumber } = ts.getLineAndCharacterOfPosition(d.file, d.start);
    const line = codeWithImport.split('\n').at(lineNumber)?.trim();
    return line ? `- ${message}\n    ${line}` : `- ${message}`;
  });
}

const fuse = new Fuse(
  [
    'client.user.get',
    'client.user.security.get',
    'client.user.security.update',
    'client.apiKeys.create',
    'client.apiKeys.delete',
    'client.apiKeys.get',
    'client.apiKeys.list',
    'client.apiKeys.update',
    'client.operations.get',
    'client.operations.list',
    'client.organizations.create',
    'client.organizations.get',
    'client.organizations.leave',
    'client.organizations.list',
    'client.organizations.update',
    'client.organizations.memberships.delete',
    'client.organizations.memberships.get',
    'client.organizations.memberships.list',
    'client.organizations.memberships.me',
    'client.organizations.memberships.update',
    'client.organizations.memberships.invitations.create',
    'client.organizations.memberships.invitations.delete',
    'client.organizations.memberships.invitations.list',
    'client.organizations.memberships.invitations.resend',
    'client.organizations.address.create',
    'client.organizations.address.get',
    'client.organizations.address.update',
    'client.organizations.billing.cost',
    'client.organizations.billing.history',
    'client.organizations.billing.recharge',
    'client.organizations.billing.statements',
    'client.organizations.billing.summary',
    'client.organizations.billing.topUp',
    'client.organizations.billing.rechargePolicy.get',
    'client.organizations.billing.rechargePolicy.update',
    'client.quotas.get',
    'client.quotas.list',
    'client.quotas.requests.cancel',
    'client.quotas.requests.create',
    'client.quotas.requests.get',
    'client.quotas.requests.list',
    'client.usage.get',
    'client.usage.list',
    'client.auditLogs.get',
    'client.auditLogs.list',
    'client.projects.create',
    'client.projects.delete',
    'client.projects.get',
    'client.projects.list',
    'client.projects.update',
    'client.regions.get',
    'client.regions.list',
    'client.instanceTypes.get',
    'client.instanceTypes.list',
    'client.compute.vms.create',
    'client.compute.vms.delete',
    'client.compute.vms.get',
    'client.compute.vms.list',
    'client.compute.vms.restart',
    'client.compute.vms.update',
    'client.compute.vms.availability.create',
    'client.compute.vms.availability.update',
    'client.compute.vms.cost.create',
    'client.compute.vms.cost.update',
    'client.compute.vms.volumes.list',
    'client.compute.vms.osImages.list',
    'client.compute.vms.metrics.list',
    'client.compute.vms.metricDescriptors.list',
    'client.compute.volumes.attach',
    'client.compute.volumes.create',
    'client.compute.volumes.delete',
    'client.compute.volumes.detach',
    'client.compute.volumes.get',
    'client.compute.volumes.list',
    'client.compute.volumes.update',
    'client.compute.volumes.availability.create',
    'client.compute.volumes.availability.update',
    'client.compute.volumes.cost.create',
    'client.compute.volumes.cost.update',
    'client.compute.volumes.snapshots.create',
    'client.compute.volumes.snapshots.delete',
    'client.compute.volumes.snapshots.get',
    'client.compute.volumes.snapshots.list',
    'client.networking.vpcs.create',
    'client.networking.vpcs.delete',
    'client.networking.vpcs.get',
    'client.networking.vpcs.list',
    'client.networking.vpcs.update',
    'client.networking.vpcs.availability.create',
    'client.networking.vpcs.availability.update',
    'client.networking.vpcs.cost.create',
    'client.networking.vpcs.cost.update',
    'client.networking.firewallRules.create',
    'client.networking.firewallRules.delete',
    'client.networking.firewallRules.get',
    'client.networking.firewallRules.list',
    'client.networking.firewallRules.update',
    'client.rpcNodes.flex.create',
    'client.rpcNodes.flex.delete',
    'client.rpcNodes.flex.get',
    'client.rpcNodes.flex.list',
    'client.rpcNodes.flex.update',
    'client.rpcNodes.flex.blockchains.list',
    'client.rpcNodes.dedicated.get',
    'client.rpcNodes.dedicated.list',
    'client.rpcNodes.dedicated.blockchains.list',
    'client.nks.kubernetesVersions.list',
    'client.nks.clusters.create',
    'client.nks.clusters.delete',
    'client.nks.clusters.get',
    'client.nks.clusters.list',
    'client.nks.clusters.update',
    'client.nks.clusters.availability.create',
    'client.nks.clusters.availability.update',
    'client.nks.clusters.cost.create',
    'client.nks.clusters.cost.update',
    'client.nks.clusters.persistentVolumeClaims.get',
    'client.nks.clusters.persistentVolumeClaims.list',
    'client.nks.clusters.kubeconfig.get',
    'client.nks.clusters.controllers.get',
    'client.nks.clusters.controllers.list',
    'client.nks.clusters.controllers.volumes.get',
    'client.nks.clusters.controllers.volumes.list',
    'client.nks.clusters.loadBalancers.get',
    'client.nks.clusters.loadBalancers.list',
    'client.nks.clusters.loadBalancers.update',
    'client.nks.clusters.pools.create',
    'client.nks.clusters.pools.delete',
    'client.nks.clusters.pools.get',
    'client.nks.clusters.pools.list',
    'client.nks.clusters.pools.update',
    'client.nks.clusters.pools.availability.create',
    'client.nks.clusters.pools.availability.update',
    'client.nks.clusters.pools.cost.create',
    'client.nks.clusters.pools.cost.update',
    'client.nks.clusters.pools.nodes.delete',
    'client.nks.clusters.pools.nodes.get',
    'client.nks.clusters.pools.nodes.list',
    'client.nks.clusters.pools.nodes.volumes.get',
    'client.nks.clusters.pools.nodes.volumes.list',
    'client.nks.clusters.pools.volumes.list',
    'client.sandboxClusters.create',
    'client.sandboxClusters.delete',
    'client.sandboxClusters.get',
    'client.sandboxClusters.list',
    'client.sandboxClusters.update',
    'client.sandboxClusters.cost.create',
    'client.sandboxVMs.create',
    'client.sandboxVMs.delete',
    'client.sandboxVMs.get',
    'client.sandboxVMs.list',
    'client.sandboxVMs.pause',
    'client.sandboxVMs.restart',
    'client.sandboxVMs.resume',
    'client.sandboxVMs.update',
    'client.sandboxVMs.cost.create',
    'client.storage.buckets.create',
    'client.storage.buckets.delete',
    'client.storage.buckets.get',
    'client.storage.buckets.list',
    'client.storage.buckets.update',
    'client.storage.buckets.availability.create',
    'client.storage.buckets.cost.create',
    'client.storage.keys.create',
    'client.storage.keys.delete',
    'client.storage.keys.get',
    'client.storage.keys.list',
    'client.storage.keys.update',
  ],
  { threshold: 1, shouldSort: true },
);

function getMethodSuggestions(fullyQualifiedMethodName: string): string[] {
  return fuse
    .search(fullyQualifiedMethodName)
    .map(({ item }) => item)
    .slice(0, 5);
}

const proxyToObj = new WeakMap<any, any>();
const objToProxy = new WeakMap<any, any>();

type ClientProxyConfig = {
  path: string[];
  isBelievedBad?: boolean;
};

function makeSdkProxy<T extends object>(obj: T, { path, isBelievedBad = false }: ClientProxyConfig): T {
  let proxy: T = objToProxy.get(obj);

  if (!proxy) {
    proxy = new Proxy(obj, {
      get(target, prop, receiver) {
        const propPath = [...path, String(prop)];
        const value = Reflect.get(target, prop, receiver);

        if (isBelievedBad || (!(prop in target) && value === undefined)) {
          // If we're accessing a path that doesn't exist, it will probably eventually error.
          // Let's proxy it and mark it bad so that we can control the error message.
          // We proxy an empty class so that an invocation or construction attempt is possible.
          return makeSdkProxy(class {}, { path: propPath, isBelievedBad: true });
        }

        if (value !== null && (typeof value === 'object' || typeof value === 'function')) {
          return makeSdkProxy(value, { path: propPath, isBelievedBad });
        }

        return value;
      },

      apply(target, thisArg, args) {
        if (isBelievedBad || typeof target !== 'function') {
          const fullyQualifiedMethodName = path.join('.');
          const suggestions = getMethodSuggestions(fullyQualifiedMethodName);
          throw new Error(
            `${fullyQualifiedMethodName} is not a function. Did you mean: ${suggestions.join(', ')}`,
          );
        }

        return Reflect.apply(target, proxyToObj.get(thisArg) ?? thisArg, args);
      },

      construct(target, args, newTarget) {
        if (isBelievedBad || typeof target !== 'function') {
          const fullyQualifiedMethodName = path.join('.');
          const suggestions = getMethodSuggestions(fullyQualifiedMethodName);
          throw new Error(
            `${fullyQualifiedMethodName} is not a constructor. Did you mean: ${suggestions.join(', ')}`,
          );
        }

        return Reflect.construct(target, args, newTarget);
      },
    });

    objToProxy.set(obj, proxy);
    proxyToObj.set(proxy, obj);
  }

  return proxy;
}

function parseError(code: string, error: unknown): string | undefined {
  if (!(error instanceof Error)) return;
  const cause = error.cause instanceof Error ? `: ${error.cause.message}` : '';
  const message = error.name ? `${error.name}: ${error.message}${cause}` : `${error.message}${cause}`;
  try {
    // Deno uses V8; the first "<anonymous>:LINE:COLUMN" is the top of stack.
    const lineNumber = error.stack?.match(/<anonymous>:([0-9]+):[0-9]+/)?.[1];
    // -1 for the zero-based indexing
    const line =
      lineNumber &&
      code
        .split('\n')
        .at(parseInt(lineNumber, 10) - 1)
        ?.trim();
    return line ? `${message}\n  at line ${lineNumber}\n    ${line}` : message;
  } catch {
    return message;
  }
}

const fetch = async (req: Request): Promise<Response> => {
  const { opts, code } = (await req.json()) as { opts: ClientOptions; code: string };

  const runFunctionSource = code ? getRunFunctionSource(code) : null;
  if (!runFunctionSource) {
    const message =
      code ?
        'The code is missing a top-level `run` function.'
      : 'The code argument is missing. Provide one containing a top-level `run` function.';
    return Response.json(
      {
        is_error: true,
        result: `${message} Write code within this template:\n\n\`\`\`\nasync function run(client) {\n  // Fill this out\n}\n\`\`\``,
        log_lines: [],
        err_lines: [],
      } satisfies WorkerOutput,
      { status: 400, statusText: 'Code execution error' },
    );
  }

  const diagnostics = getTSDiagnostics(code);
  if (diagnostics.length > 0) {
    return Response.json(
      {
        is_error: true,
        result: `The code contains TypeScript diagnostics:\n${diagnostics.join('\n')}`,
        log_lines: [],
        err_lines: [],
      } satisfies WorkerOutput,
      { status: 400, statusText: 'Code execution error' },
    );
  }

  const client = new NirvanaLabs({
    ...opts,
  });

  const log_lines: string[] = [];
  const err_lines: string[] = [];
  const originalConsole = globalThis.console;
  globalThis.console = {
    ...originalConsole,
    log: (...args: unknown[]) => {
      log_lines.push(util.format(...args));
    },
    error: (...args: unknown[]) => {
      err_lines.push(util.format(...args));
    },
  };
  try {
    let run_ = async (client: any) => {};
    run_ = (await tseval(`${code}\nexport default run;`)).default;
    const result = await run_(makeSdkProxy(client, { path: ['client'] }));
    return Response.json({
      is_error: false,
      result,
      log_lines,
      err_lines,
    } satisfies WorkerOutput);
  } catch (e) {
    return Response.json(
      {
        is_error: true,
        result: parseError(code, e),
        log_lines,
        err_lines,
      } satisfies WorkerOutput,
      { status: 400, statusText: 'Code execution error' },
    );
  } finally {
    globalThis.console = originalConsole;
  }
};

export default { fetch };
