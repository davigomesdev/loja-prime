import { DomainError } from '../../domain/domain-error.js';

export class InvalidSearchParamsError extends DomainError {
  public readonly code = 'INVALID_SEARCH_PARAMS';

  public constructor(detail: string) {
    super(`Parâmetros de busca inválidos: ${detail}`);
  }
}
