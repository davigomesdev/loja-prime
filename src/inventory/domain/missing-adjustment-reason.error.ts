import { DomainError } from '../../shared/domain/domain-error.js';

export class MissingAdjustmentReasonError extends DomainError {
  public readonly code = 'MISSING_ADJUSTMENT_REASON';

  public constructor() {
    super('Informe o motivo do ajuste de estoque.');
  }
}
