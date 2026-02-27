import { randomUUID } from "crypto";

export class User {
  public readonly id: string;
  private name: string;
  private email: string;
  private password: string;

  constructor(name: string, email: string, password: string) {
    this.id = randomUUID();
    this.name = name;
    this.email = email;
    this.password = password;
  }
}
