import { GroupFilter } from './GroupFilter.js';

/**
 * Matches groups for one course.
 *
 * STUB - owner: Artesa. Method names match the class diagram.
 */
export class CourseFilter extends GroupFilter {
  /** @param {import('../domain/Course.js').Course} course */
  constructor(course) {
    super();
    // TODO (Artesa): store course
  }

  matches(group) {
    throw new Error('Not implemented: CourseFilter.matches');
  }
}
