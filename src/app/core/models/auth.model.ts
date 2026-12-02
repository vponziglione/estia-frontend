export interface LoginRequest {
  email: string;
  password: string;
}

export interface RegistrazioneRequest {
  nome: string;
  email: string;
  password: string;
}

export interface AuthResponse {
  token: string;
  email: string;
  nome: string;
  ruolo: 'AGENTE' | 'ADMIN_AGENZIA';
}
