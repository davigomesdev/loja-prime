import type { User } from '../../domain/user.entity.js';
import type { UseCase } from '../../../shared/application/use-case.js';
import type { UserOutput } from '../user-output.js';
import type { UserRepository } from '../ports/user.repository.js';

import { UniqueId } from '../../../shared/domain/unique-id.value-object.js';
import { toUserOutput } from '../user-output.js';
import { UserNotFoundError } from '../errors/user-not-found.error.js';

export type GetProfileInput = {
  userId: string;
};

export class GetProfileUseCase implements UseCase<GetProfileInput, UserOutput> {
  public constructor(private readonly users: UserRepository) {}

  public async execute(input: GetProfileInput): Promise<UserOutput> {
    const user = await this.findUser(input.userId);
    return toUserOutput(user);
  }

  private async findUser(userId: string): Promise<User> {
    const user = await this.users.findById(UniqueId.from(userId));

    if (!user) {
      throw new UserNotFoundError();
    }

    return user;
  }
}
