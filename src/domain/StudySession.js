/**
 * One study session of a group (start, location). Immutable once created.
 */
export class StudySession {
  #start;
  #location;

  /**
   * @param {Date} start start time of the session
   * @param {string} location where the session takes place
   */
  constructor(start, location) {
    this.#start = start;
    this.#location = location;
  }

  /** @returns {Date} start time */
  get start() {
    return this.#start;
  }

  /** @returns {string} location */
  get location() {
    return this.#location;
  }
}
