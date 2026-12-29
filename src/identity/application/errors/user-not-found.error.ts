import { DomainError } from '../../../shared/domain/domain-error.js';

export class UserNotFoundError extends DomainError {
  public readonly code = 'USER_NOT_FOUND';

  public constructor() {
    super('Usuário não encontrado.');
  }
}
