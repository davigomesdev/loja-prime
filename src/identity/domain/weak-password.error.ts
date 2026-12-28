import { DomainError } from '../../shared/domain/domain-error.js';

export class WeakPasswordError extends DomainError {
  public readonly code = 'WEAK_PASSWORD';

  public constructor(minLength: number, maxLength: number) {
    super(
      `A senha deve ter entre ${minLength} e ${maxLength} caracteres, com letras e números.`,
    );
  }
}
