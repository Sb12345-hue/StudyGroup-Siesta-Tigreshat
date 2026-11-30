import { GroupFilter } from './GroupFilter.js';

/**
 * Concrete strategy: matches groups that are not full.
 *
 * Owner: Artesa.
 */
export class HasSpaceFilter extends GroupFilter {
  /**
   * @param {import('../domain/StudyGroup.js').StudyGroup} group
   * @returns {boolean} true if the group still has a free place
   */
  matches(group) {
    return !group.isFull();
  }
}
