import { DomainError } from '../../../shared/domain/domain-error.js';

export class SkuAlreadyInUseError extends DomainError {
  public readonly code = 'SKU_ALREADY_IN_USE';

  public constructor(sku: string) {
    super(`O SKU "${sku}" já está em uso.`);
  }
}
