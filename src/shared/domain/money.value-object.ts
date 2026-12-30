import { ValueObject } from './value-object.js';
import { InvalidMoneyError } from './invalid-money.error.js';

/** Valor em centavos de real: inteiro, para não sofrer com ponto flutuante. */
export class Money extends ValueObject<{ cents: number }> {
  public static fromCents(cents: number): Money {
    if (!Number.isSafeInteger(cents) || cents < 0) {
      throw new InvalidMoneyError(cents);
    }

    return new Money({ cents });
  }

  public static zero(): Money {
    return Money.fromCents(0);
  }

  public add(other: Money): Money {
    return Money.fromCents(this.props.cents + other.props.cents);
  }

  public multiply(factor: number): Money {
    return Money.fromCents(this.props.cents * factor);
  }

  public isGreaterThan(other: Money): boolean {
    return this.props.cents > other.props.cents;
  }

  public toCents(): number {
    return this.props.cents;
  }
}
