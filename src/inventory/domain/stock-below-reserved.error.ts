import { DomainError } from '../../shared/domain/domain-error.js';

export class StockBelowReservedError extends DomainError {
  public readonly code = 'STOCK_BELOW_RESERVED';

  public constructor(onHand: number, reserved: number) {
    super(
      `O estoque físico (${onHand}) não pode ficar abaixo do reservado (${reserved}).`,
    );
  }
}
