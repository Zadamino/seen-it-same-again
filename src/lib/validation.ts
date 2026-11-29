import {z} from 'zod';
const httpsUrl=z.string().url().refine(v=>new URL(v).protocol==='https:','Use an HTTPS URL');
export const submissionSchema=z.object({name:z.string().min(2).max(100),description:z.string().min(10).max(5000),github_url:httpsUrl.refine(v=>new URL(v).hostname==='github.com','Use a github.com repository URL'),documentation_url:z.union([httpsUrl,z.literal('')]),logo_url:z.union([httpsUrl,z.literal('')]),category_id:z.string().uuid(),language:z.string().min(1),deployment_type:z.enum(['STDIO','HTTP','Docker']),installation_instructions:z.string().min(5),tools:z.array(z.string().min(1).max(100)).max(100)});
export const reviewSchema=z.object({rating:z.number().int().min(1).max(5),comment:z.string().min(3).max(2000)});
