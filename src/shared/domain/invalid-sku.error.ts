import { DomainError } from './domain-error.js';

export class InvalidSkuError extends DomainError {
  public readonly code = 'INVALID_SKU';

  public constructor(value: string) {
    super(`SKU inválido: "${value}".`);
  }
}
