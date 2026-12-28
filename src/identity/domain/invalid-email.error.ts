import { DomainError } from '../../shared/domain/domain-error.js';

export class InvalidEmailError extends DomainError {
  public readonly code = 'INVALID_EMAIL';

  public constructor(value: string) {
    super(`E-mail inválido: "${value}".`);
  }
}
