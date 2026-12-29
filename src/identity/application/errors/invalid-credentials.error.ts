import { DomainError } from '../../../shared/domain/domain-error.js';

export class InvalidCredentialsError extends DomainError {
  public readonly code = 'INVALID_CREDENTIALS';

  public constructor() {
    super('E-mail ou senha inválidos.');
  }
}
