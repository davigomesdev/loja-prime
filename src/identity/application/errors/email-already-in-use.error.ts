import { DomainError } from '../../../shared/domain/domain-error.js';

export class EmailAlreadyInUseError extends DomainError {
  public readonly code = 'EMAIL_ALREADY_IN_USE';

  public constructor(email: string) {
    super(`O e-mail "${email}" já está em uso.`);
  }
}
