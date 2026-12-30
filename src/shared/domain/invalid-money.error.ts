import { DomainError } from './domain-error.js';

export class InvalidMoneyError extends DomainError {
  public readonly code = 'INVALID_MONEY';

  public constructor(cents: number) {
    super(
      `Valor monetário inválido: ${cents}. Use centavos inteiros e não negativos.`,
    );
  }
}
