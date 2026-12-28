import { DomainEvent } from '../../shared/domain/domain-event.js';

export class UserRegistered extends DomainEvent {
  public readonly eventName = 'UserRegistered';

  public constructor(
    aggregateId: string,
    readonly email: string,
  ) {
    super(aggregateId);
  }
}
