import { Sku } from '../../shared/domain/sku.value-object.js';
import { Money } from '../../shared/domain/money.value-object.js';
import { UniqueId } from '../../shared/domain/unique-id.value-object.js';
import { ProductName } from './product-name.value-object.js';
import { AggregateRoot } from '../../shared/domain/aggregate-root.js';

type ProductProps = {
  sku: Sku;
  name: ProductName;
  price: Money;
  active: boolean;
};

export type CreateProductProps = Omit<ProductProps, 'active'>;

export type ProductSnapshot = {
  id: string;
  sku: string;
  name: string;
  priceInCents: number;
  active: boolean;
};

export class Product extends AggregateRoot {
  private constructor(
    id: UniqueId,
    private props: ProductProps,
  ) {
    super(id);
  }

  public static create(props: CreateProductProps): Product {
    return new Product(UniqueId.create(), { ...props, active: true });
  }

  public static restore(snapshot: ProductSnapshot): Product {
    return new Product(UniqueId.from(snapshot.id), {
      sku: Sku.create(snapshot.sku),
      name: ProductName.create(snapshot.name),
      price: Money.fromCents(snapshot.priceInCents),
      active: snapshot.active,
    });
  }

  public rename(name: ProductName): void {
    this.props = { ...this.props, name };
  }

  public changePrice(price: Money): void {
    this.props = { ...this.props, price };
  }

  public activate(): void {
    this.props = { ...this.props, active: true };
  }

  public deactivate(): void {
    this.props = { ...this.props, active: false };
  }

  public isActive(): boolean {
    return this.props.active;
  }

  public toSnapshot(): ProductSnapshot {
    return {
      id: this.id.toString(),
      sku: this.props.sku.toString(),
      name: this.props.name.toString(),
      priceInCents: this.props.price.toCents(),
      active: this.props.active,
    };
  }
}
