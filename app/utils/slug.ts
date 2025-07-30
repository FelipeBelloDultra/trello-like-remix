export class Slug {
  private _value: string;

  public get value() {
    return this._value;
  }

  private constructor(value: string) {
    this._value = value;
  }

  private generateRandomSuffix() {
    const LENGTH = 7;
    const IGNORED_START = 2;

    return (
      Math.random()
        .toString(20)
        .slice(IGNORED_START, LENGTH + IGNORED_START) + Date.now()
    );
  }

  public addSuffix() {
    const suffix = this.generateRandomSuffix();
    const finalValue = `${this._value}-${suffix}`;

    this._value = finalValue;
  }

  /**
   * Receives a string and normalize it as a slug.
   *
   * Example: "An example title" => "an-example-title"
   *
   * @param text {string}
   */
  public static createFromText(text: string): Slug {
    const slugText = text
      .normalize("NFKD")
      .toLowerCase()
      .trim()
      .replace(/\s+/g, "-")
      .replace(/[^\w-]+/g, "")
      .replace(/_/g, "-")
      .replace(/--+/g, "-")
      .replace(/-$/g, "");

    return new Slug(slugText);
  }

  public static create(value: string) {
    return new Slug(value);
  }
}
