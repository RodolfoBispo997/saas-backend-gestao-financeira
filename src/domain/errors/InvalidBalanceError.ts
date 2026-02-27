import { DomainError } from "./DomainError";

export class InvalidBalanceError extends DomainError {
  constructor() {
    super("Valor não aceito");
  }
}
