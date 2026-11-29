import {describe,expect,it} from 'vitest';
import {submissionSchema} from '@/lib/validation';
import {requiresHumanApproval,transportSchema} from '@/lib/mcp-integration/contracts';
const valid={name:'Docs server',description:'Searches product documentation safely.',github_url:'https://github.com/acme/docs-mcp',documentation_url:'',logo_url:'',category_id:'7a8bd5a7-0e94-4a8e-81dd-07ef7fc8c60a',language:'TypeScript',deployment_type:'STDIO' as const,installation_instructions:'Follow the README.',tools:['search_docs']};
describe('MCPHub rules',()=>{
 it('accepts only GitHub HTTPS repository submissions',()=>{expect(submissionSchema.safeParse(valid).success).toBe(true);expect(submissionSchema.safeParse({...valid,github_url:'http://github.com/acme/docs-mcp'}).success).toBe(false);});
 it('requires explicit approval for sensitive tools',()=>{expect(requiresHumanApproval('delete_file',false)).toBe(true);expect(requiresHumanApproval('read_docs',false)).toBe(false);});
 it('rejects non-HTTPS remote MCP endpoints',()=>{expect(transportSchema.safeParse({kind:'http',endpoint:'http://example.com/mcp'}).success).toBe(false);});
});
