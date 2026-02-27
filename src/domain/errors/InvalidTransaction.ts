import { DomainError } from "./DomainError";

export class InvalidTransaction extends DomainError {
  constructor(message: string) {
    super(message);
  }
}
