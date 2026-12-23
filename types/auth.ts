export type AuthRole = 'viewer' | 'author' | 'admin';

export interface AuthSession {
  userId: string;
  email: string;
  role: AuthRole;
  scopes: readonly string[];
}

export interface AuthGuardRequirement {
  allowedRoles?: readonly AuthRole[];
  requiredScopes?: readonly string[];
}

export type AuthGuardFailureReason =
  | 'UNAUTHENTICATED'
  | 'INSUFFICIENT_ROLE'
  | 'MISSING_SCOPE';

export type AuthGuardResult<TData = AuthSession> =
  | {
      authorized: true;
      data: TData;
    }
  | {
      authorized: false;
      reason: AuthGuardFailureReason;
      statusCode: 401 | 403;
    };

export type SessionResolver = () => Promise<AuthSession | null>;
