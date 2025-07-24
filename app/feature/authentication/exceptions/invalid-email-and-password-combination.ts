export class InvalidEmailAndPasswordCombination extends Error {
  public constructor() {
    super("invalid email/password combination.");
  }
}
