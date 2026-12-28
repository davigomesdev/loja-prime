import type { UserSnapshot } from '../user.entity.js';

import { faker } from '@faker-js/faker';

import { User } from '../user.entity.js';
import { Role } from '../role.js';
import { UniqueId } from '../../../shared/domain/unique-id.value-object.js';

export class UserBuilder {
  private snapshot: UserSnapshot = {
    id: UniqueId.create().toString(),
    name: faker.person.fullName(),
    email: faker.internet.email(),
    passwordHash: `hashed:${faker.internet.password()}`,
    role: Role.CUSTOMER,
  };

  public withName(name: string): this {
    return this.with({ name });
  }

  public withEmail(email: string): this {
    return this.with({ email });
  }

  public withPasswordHash(passwordHash: string): this {
    return this.with({ passwordHash });
  }

  public withRole(role: Role): this {
    return this.with({ role });
  }

  public build(): User {
    return User.restore(this.snapshot);
  }

  private with(changes: Partial<UserSnapshot>): this {
    this.snapshot = { ...this.snapshot, ...changes };
    return this;
  }
}

export function aUser(): UserBuilder {
  return new UserBuilder();
}
