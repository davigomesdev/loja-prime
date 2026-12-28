import { DomainError } from '../../shared/domain/domain-error.js';

export class InvalidRoleError extends DomainError {
  public readonly code = 'INVALID_ROLE';

  public constructor(value: string) {
    super(`Perfil inválido: "${value}".`);
  }
}
