import type { HttpClient } from '../http/http-client';
import { AuthResponseSchema, type AuthResponse, type LoginInput, type RegisterInput } from '../schemas/auth.schema';
import { SafeUserSchema, type SafeUser } from '../schemas/user.schema';

// Fonctions pures : elles prennent le HttpClient et tapent les endpoints RÉELS du backend
// (attention : le POC Flutter utilisait /auth/login, obsolète — le vrai est /auth/login/email).

export const authService = {
  /**
   * Crée le compte. Pour une entreprise, seuls email / mot de passe / rôle partent ici :
   * le backend ignore les champs entreprise au signup, l'entreprise se crée ensuite
   * via companyService.create (POST /companies).
   */
  async register(http: HttpClient, input: RegisterInput): Promise<AuthResponse> {
    const body =
      input.role === 'COMPANY'
        ? { role: input.role, email: input.email, password: input.password, description: input.description }
        : input;
    const data = await http.post<unknown>('/auth/signup', body, { auth: false });
    return AuthResponseSchema.parse(data);
  },

  async login(http: HttpClient, input: LoginInput): Promise<AuthResponse> {
    const data = await http.post<unknown>('/auth/login/email', input, { auth: false });
    return AuthResponseSchema.parse(data);
  },

  async logout(http: HttpClient, refreshToken: string | null): Promise<void> {
    await http.post<unknown>('/auth/logout', refreshToken ? { refresh_token: refreshToken } : {}, {
      auth: false,
    });
  },

  async me(http: HttpClient): Promise<SafeUser> {
    const data = await http.get<unknown>('/users/me');
    return SafeUserSchema.parse(data);
  },
};
