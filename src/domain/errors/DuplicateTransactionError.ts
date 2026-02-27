import { DomainError } from "./DomainError";

export class DuplicateTransactionError extends DomainError {
  constructor() {
    super("Transação já realizada");
  }
}
