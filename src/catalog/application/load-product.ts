import type { Product } from '../domain/product.entity.js';
import type { ProductRepository } from './ports/product.repository.js';

import { UniqueId } from '../../shared/domain/unique-id.value-object.js';
import { ProductNotFoundError } from './errors/product-not-found.error.js';

export async function loadProduct(
  products: ProductRepository,
  productId: string,
): Promise<Product> {
  const product = await products.findById(UniqueId.from(productId));

  if (!product) {
    throw new ProductNotFoundError();
  }

  return product;
}
