// js/observers/GroupObserver.js · Owner: Era
// JavaScript has no interfaces, so this base class throws until a subclass overrides it.

/** Observer in the Observer pattern. */
export class GroupObserver {
  /**
   * Called by a StudyGroup when something changes.
   * @param {StudyGroup} group the group that changed
   * @param {string} message what happened
   */
  update(group, message) {
    throw new Error('not implemented');
  }
}
