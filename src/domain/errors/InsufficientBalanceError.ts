import { DomainError } from "./DomainError";

export class InsufficientBalanceError extends DomainError {
  constructor() {
    super("Valor insuficiente");
  }
}
