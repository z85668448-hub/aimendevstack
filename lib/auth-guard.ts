import type {
  AuthGuardRequirement,
  AuthGuardResult,
  AuthSession,
  SessionResolver,
} from '@/types/auth';

/**
 * Security reference pattern: enforce authentication and authorization directly
 * adjacent to server-side data access (Server Components, Route Handlers, or
 * Server Actions), rather than relying solely on proxy/middleware checks.
 */
export async function requireAuthorizedAccess(
  resolveSession: SessionResolver,
  requirement: AuthGuardRequirement = {}
): Promise<AuthGuardResult<AuthSession>> {
  const session = await resolveSession();

  if (!session) {
    return {
      authorized: false,
      reason: 'UNAUTHENTICATED',
      statusCode: 401,
    };
  }

  if (
    requirement.allowedRoles &&
    requirement.allowedRoles.length > 0 &&
    !requirement.allowedRoles.includes(session.role)
  ) {
    return {
      authorized: false,
      reason: 'INSUFFICIENT_ROLE',
      statusCode: 403,
    };
  }

  if (requirement.requiredScopes && requirement.requiredScopes.length > 0) {
    const scopeSet = new Set(session.scopes);
    const hasAllScopes = requirement.requiredScopes.every((scope) =>
      scopeSet.has(scope)
    );

    if (!hasAllScopes) {
      return {
        authorized: false,
        reason: 'MISSING_SCOPE',
        statusCode: 403,
      };
    }
  }

  return {
    authorized: true,
    data: session,
  };
}

/**
 * Wraps any protected server data loader so that authorization is always
 * verified right before the data query executes.
 */
export async function withAuthorizedDataAccess<TResult>(
  resolveSession: SessionResolver,
  requirement: AuthGuardRequirement,
  loader: (session: AuthSession) => Promise<TResult>
): Promise<AuthGuardResult<TResult>> {
  const access = await requireAuthorizedAccess(resolveSession, requirement);

  if (!access.authorized) {
    return access;
  }

  const data = await loader(access.data);
  return {
    authorized: true,
    data,
  };
}
