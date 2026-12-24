import { DomainError } from './domain-error.js';

export class InvalidIdError extends DomainError {
  public readonly code = 'INVALID_ID';

  public constructor(value: string) {
    super(`Identificador inválido: "${value}".`);
  }
}
