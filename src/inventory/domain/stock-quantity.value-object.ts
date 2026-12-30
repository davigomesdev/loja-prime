import { ValueObject } from '../../shared/domain/value-object.js';
import { InvalidStockQuantityError } from './invalid-stock-quantity.error.js';

/** Unidades de um item no depósito: inteiro e nunca negativo (RN07). */
export class StockQuantity extends ValueObject<{ units: number }> {
  public static of(units: number): StockQuantity {
    if (!Number.isSafeInteger(units) || units < 0) {
      throw new InvalidStockQuantityError(units);
    }
    return new StockQuantity({ units });
  }

  public static zero(): StockQuantity {
    return StockQuantity.of(0);
  }

  public add(other: StockQuantity): StockQuantity {
    return StockQuantity.of(this.props.units + other.props.units);
  }

  public subtract(other: StockQuantity): StockQuantity {
    return StockQuantity.of(this.props.units - other.props.units);
  }

  public isLessThan(other: StockQuantity): boolean {
    return this.props.units < other.props.units;
  }

  public isZero(): boolean {
    return this.props.units === 0;
  }

  public toNumber(): number {
    return this.props.units;
  }
}
