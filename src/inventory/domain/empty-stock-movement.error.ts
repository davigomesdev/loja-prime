import { DomainError } from '../../shared/domain/domain-error.js';

export class EmptyStockMovementError extends DomainError {
  public readonly code = 'EMPTY_STOCK_MOVEMENT';

  public constructor() {
    super('A quantidade movimentada deve ser maior que zero.');
  }
}
