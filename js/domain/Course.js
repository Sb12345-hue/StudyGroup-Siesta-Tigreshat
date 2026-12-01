// js/domain/Course.js · Owner: Dea

/** A course that study groups belong to, e.g. NSSA-383. */
export class Course {
  /**
   * @param {string} code course code, e.g. "NSSA-383"
   * @param {string} name course name
   */
  constructor(code, name) {
    this.code = code;
    this.name = name;
  }
}
