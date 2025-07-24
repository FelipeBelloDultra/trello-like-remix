export class UserNotFoundError extends Error {
  public constructor() {
    super("user not found.");
    this.name = UserNotFoundError.name;
  }
}
