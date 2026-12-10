import { z } from 'zod';
import type { HttpClient } from '../http/http-client';
import { CompanyMemberSchema, CompanySchema } from '../schemas/user.schema';

/** Miroir du CreateCompanyDto backend (src/dtos/company.dto.ts). */
export interface CreateCompanyInput {
  company_name: string;
  company_size?: number;
  description?: string;
  logo_url?: string;
}

const CreatedCompanySchema = z.object({ company: CompanySchema, member: CompanyMemberSchema });
export type CreatedCompany = z.infer<typeof CreatedCompanySchema>;

export const companyService = {
  /** Crée une entreprise ; l'utilisateur courant en devient ADMIN. */
  async create(http: HttpClient, input: CreateCompanyInput): Promise<CreatedCompany> {
    const data = await http.post<unknown>('/companies', input);
    return CreatedCompanySchema.parse(data);
  },
};
