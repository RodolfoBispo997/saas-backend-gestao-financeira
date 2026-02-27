import { DomainError } from "./DomainError";

export class TransactionOwnershipError extends DomainError {
  constructor() {
    super("Não pertence a mesma conta");
  }
}
