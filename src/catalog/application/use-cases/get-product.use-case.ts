import type { UseCase } from '../../../shared/application/use-case.js';
import type { ProductOutput } from '../product-output.js';
import type { ProductRepository } from '../ports/product.repository.js';

import { loadProduct } from '../load-product.js';
import { toProductOutput } from '../product-output.js';

export type GetProductInput = {
  productId: string;
};

export class GetProductUseCase implements UseCase<
  GetProductInput,
  ProductOutput
> {
  public constructor(private readonly products: ProductRepository) {}

  public async execute(input: GetProductInput): Promise<ProductOutput> {
    const product = await loadProduct(this.products, input.productId);
    return toProductOutput(product);
  }
}
