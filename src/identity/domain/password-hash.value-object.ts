import { ValueObject } from '../../shared/domain/value-object.js';
import { InvalidPasswordHashError } from './invalid-password-hash.error.js';

export class PasswordHash extends ValueObject<{ value: string }> {
  public static fromHash(value: string): PasswordHash {
    if (value.trim().length === 0) {
      throw new InvalidPasswordHashError();
    }

    return new PasswordHash({ value });
  }

  public toString(): string {
    return this.props.value;
  }
}
