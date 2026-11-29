/**
 * Observer interface. JavaScript has no interfaces, so this is a base class
 * whose method throws; concrete observers extend it.
 */
export class GroupObserver {
  /**
   * Called by a StudyGroup when something happens in it.
   * @param {object} group the StudyGroup that changed
   * @param {string} message what happened
   */
  update(group, message) {
    throw new Error('Not implemented: GroupObserver.update');
  }
}
