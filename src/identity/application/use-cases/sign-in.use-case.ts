import type { UseCase } from '../../../shared/application/use-case.js';
import type { UserOutput } from '../user-output.js';
import type { PasswordHasher } from '../ports/password-hasher.js';
import type { UserRepository } from '../ports/user.repository.js';

import { toUserOutput } from '../user-output.js';
import { InvalidCredentialsError } from '../errors/invalid-credentials.error.js';

import { Email } from '../../domain/email.value-object.js';
import { Password } from '../../domain/password.value-object.js';

export type SignInInput = {
  email: string;
  password: string;
};

type Credentials = {
  email: Email;
  password: Password;
};

export class SignInUseCase implements UseCase<SignInInput, UserOutput> {
  public constructor(
    private readonly users: UserRepository,
    private readonly passwordHasher: PasswordHasher,
  ) {}

  public async execute(input: SignInInput): Promise<UserOutput> {
    const credentials = parseCredentials(input);

    if (!credentials) {
      throw new InvalidCredentialsError();
    }

    const user = await this.users.findByEmail(credentials.email);

    const authenticated = await user?.authenticate(
      credentials.password,
      this.passwordHasher,
    );

    if (!user || !authenticated) {
      throw new InvalidCredentialsError();
    }

    return toUserOutput(user);
  }
}

/**
 * Dados malformados recebem a mesma resposta de uma senha errada:
 * quem tenta adivinhar credenciais não aprende nada com a mensagem.
 */
function parseCredentials(input: SignInInput): Credentials | null {
  try {
    return {
      email: Email.create(input.email),
      password: Password.create(input.password),
    };
  } catch {
    return null;
  }
}
