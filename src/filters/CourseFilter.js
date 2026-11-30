import { GroupFilter } from './GroupFilter.js';

/**
 * Concrete strategy: matches groups for one course.
 *
 * Owner: Artesa.
 */
export class CourseFilter extends GroupFilter {
  #course;

  /** @param {import('../domain/Course.js').Course} course the course to match */
  constructor(course) {
    super();
    if (!course) throw new Error('CourseFilter needs a course');
    this.#course = course;
  }

  /** @returns {import('../domain/Course.js').Course} the course this filter matches */
  get course() {
    return this.#course;
  }

  /**
   * @param {import('../domain/StudyGroup.js').StudyGroup} group
   * @returns {boolean} true if the group belongs to this filter's course
   */
  matches(group) {
    return group.course?.code === this.#course.code;
  }
}
