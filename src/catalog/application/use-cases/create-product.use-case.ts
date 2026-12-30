import type { UseCase } from '../../../shared/application/use-case.js';
import type { ProductOutput } from '../product-output.js';
import type { ProductRepository } from '../ports/product.repository.js';

import { toProductOutput } from '../product-output.js';
import { SkuAlreadyInUseError } from '../errors/sku-already-in-use.error.js';

import { Sku } from '../../../shared/domain/sku.value-object.js';
import { Money } from '../../../shared/domain/money.value-object.js';
import { Product } from '../../domain/product.entity.js';
import { ProductName } from '../../domain/product-name.value-object.js';

export type CreateProductInput = {
  sku: string;
  name: string;
  priceInCents: number;
};

export class CreateProductUseCase implements UseCase<
  CreateProductInput,
  ProductOutput
> {
  public constructor(private readonly products: ProductRepository) {}

  public async execute(input: CreateProductInput): Promise<ProductOutput> {
    const sku = Sku.create(input.sku);
    const name = ProductName.create(input.name);
    const price = Money.fromCents(input.priceInCents);

    await this.ensureSkuIsAvailable(sku);

    const product = Product.create({ sku, name, price });
    await this.products.save(product);

    return toProductOutput(product);
  }

  private async ensureSkuIsAvailable(sku: Sku): Promise<void> {
    const existing = await this.products.findBySku(sku);
    if (existing) {
      throw new SkuAlreadyInUseError(sku.toString());
    }
  }
}
