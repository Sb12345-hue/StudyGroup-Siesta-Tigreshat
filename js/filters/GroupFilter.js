// js/filters/GroupFilter.js · Owner: Artesa
// JavaScript has no interfaces, so this base class throws until a subclass overrides it.

/** Strategy in the Strategy pattern. */
export class GroupFilter {
  /**
   * @param {StudyGroup} group
   * @returns {boolean} true when the group should be shown
   */
  matches(group) {
    throw new Error('not implemented');
  }
}
