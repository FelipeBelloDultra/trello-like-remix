export class UserEmailAlreadyUsed extends Error {
  public constructor() {
    super("user email already used.");
  }
}
