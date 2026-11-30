/**
 * Strategy interface: one search option for browsing groups.
 * Every concrete filter extends this class and overrides matches().
 * GroupManager.browseGroups(filter) only knows this interface, so a new
 * search option is a new class and browseGroups() never changes.
 *
 * Owner: Artesa.
 */
export class GroupFilter {
  /**
   * @param {import('../domain/StudyGroup.js').StudyGroup} group the group to check
   * @returns {boolean} true if the group should be shown
   */
  matches(group) {
    throw new Error('Not implemented: GroupFilter.matches');
  }
}
