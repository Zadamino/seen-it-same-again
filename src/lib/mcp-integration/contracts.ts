import {z} from 'zod';
export const transportSchema=z.discriminatedUnion('kind',[z.object({kind:z.literal('http'),endpoint:z.string().url().refine(v=>new URL(v).protocol==='https:','Remote servers must use HTTPS')}),z.object({kind:z.literal('stdio'),artifactId:z.string().uuid(),allowedEnvironment:z.array(z.string().regex(/^[A-Z_][A-Z0-9_]*$/)).max(50)})]);
export const invocationPolicySchema=z.object({timeoutMs:z.number().int().min(1000).max(30000),requiresApproval:z.boolean(),allowNetwork:z.boolean(),allowedHosts:z.array(z.string()).max(50)});
export type ConnectionStatus='unknown'|'checking'|'reachable'|'unreachable';
export interface McpAdapter{discover(signal:AbortSignal):Promise<{tools:{name:string;description?:string;inputSchema:unknown}[]}>;invoke(input:{tool:string;arguments:Record<string,unknown>;approvedBy?:string},signal:AbortSignal):Promise<unknown>;}
export function requiresHumanApproval(toolName:string,declaredSensitive:boolean){return declaredSensitive||/(delete|write|send|execute|shell|payment|transfer|update|create)/i.test(toolName);}
