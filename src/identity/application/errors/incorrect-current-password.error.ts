import { DomainError } from '../../../shared/domain/domain-error.js';

export class IncorrectCurrentPasswordError extends DomainError {
  public readonly code = 'INCORRECT_CURRENT_PASSWORD';

  public constructor() {
    super('A senha atual está incorreta.');
  }
}
