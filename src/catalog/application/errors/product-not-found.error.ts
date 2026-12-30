import { DomainError } from '../../../shared/domain/domain-error.js';

export class ProductNotFoundError extends DomainError {
  public readonly code = 'PRODUCT_NOT_FOUND';

  public constructor() {
    super('Produto não encontrado.');
  }
}
