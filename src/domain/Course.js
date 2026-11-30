
/**
 * A course loaded at startup (code, title).
 */
export class Course {
  #code;
  #title;

  constructor(code, title) {
    this.#code = code;
    this.#title = title;
  }

  get code() {
    return this.#code;
  }

  get title() {
    return this.#title;
  }
}
