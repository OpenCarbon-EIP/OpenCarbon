import { z } from 'zod';

// Miroir des modèles Prisma (consultant / company) et du type SafeUser du backend
// (src/types/user.types.ts). Volontairement tolérant (.nullish, passthrough) pour ne
// pas casser si le backend ajoute des champs.

export const RoleSchema = z.enum(['CONSULTANT', 'COMPANY']);
export type Role = z.infer<typeof RoleSchema>;

/** Libellés affichés des rôles — partagés mobile + web. */
export const ROLE_LABELS: Record<Role, string> = {
  CONSULTANT: 'Consultant',
  COMPANY: 'Entreprise',
};

export const ConsultantSchema = z
  .object({
    id: z.string(),
    id_user: z.string(),
    first_name: z.string(),
    last_name: z.string(),
    professional_title: z.string(),
    description: z.string().nullish(),
    photo_url: z.string().nullish(),
    rating_score: z.number().default(0),
    is_verified: z.boolean().default(false),
  })
  .passthrough();
export type Consultant = z.infer<typeof ConsultantSchema>;

export const CompanySchema = z
  .object({
    id: z.string(),
    company_name: z.string(),
    industry_sector: z.unknown().nullish(),
    company_size: z.number().nullish(),
    description: z.string().nullish(),
    logo_url: z.string().nullish(),
  })
  .passthrough();
export type Company = z.infer<typeof CompanySchema>;

// Une entreprise peut avoir plusieurs membres (modèle company_member) : un utilisateur
// COMPANY y est rattaché comme ADMIN (création) ou MEMBER (invitation, domaine email).
export const CompanyMemberSchema = z
  .object({
    id: z.string(),
    id_company: z.string(),
    id_user: z.string(),
    role: z.enum(['ADMIN', 'MEMBER']),
    status: z.enum(['ACTIVE', 'PENDING_APPROVAL', 'REJECTED']),
    company: CompanySchema.optional(),
  })
  .passthrough();
export type CompanyMember = z.infer<typeof CompanyMemberSchema>;

export const SafeUserSchema = z
  .object({
    id: z.string(),
    email: z.string().email(),
    role: RoleSchema,
    consultant: ConsultantSchema.nullish(),
    company_members: z.array(CompanyMemberSchema).optional(),
  })
  .passthrough();
export type SafeUser = z.infer<typeof SafeUserSchema>;

/** Entreprise dont l'utilisateur est membre actif (la première), ou null. */
export const activeCompany = (user: SafeUser): Company | null =>
  user.company_members?.find((member) => member.status === 'ACTIVE')?.company ?? null;
