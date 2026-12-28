import { DomainError } from '../../shared/domain/domain-error.js';

export class InvalidNameError extends DomainError {
  public readonly code = 'INVALID_NAME';

  public constructor(minLength: number, maxLength: number) {
    super(
      `Nome inválido: deve ter entre ${minLength} e ${maxLength} caracteres.`,
    );
  }
}
