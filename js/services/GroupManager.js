// js/services/GroupManager.js · Owners: Dea (create, find) · Artesa (browse, getMyGroups)
// Two owners: never edit the same method at the same time.

export class GroupManager {
  /** @param {GroupFactory} factory */
  constructor(factory) {
    this.factory = factory;
    this.groups = [];
  }

  // ---- Dea ----
  /** Creates a group through the factory and keeps it. */
  createGroup(name, course, organiser, maxMembers) { throw new Error('not implemented'); }

  /** @returns {StudyGroup|undefined} the group with this id */
  findGroup(id) { throw new Error('not implemented'); }

  // ---- Artesa ----
  /**
   * @param {GroupFilter[]} filters strategies to apply
   * @returns {StudyGroup[]} groups that match every filter
   */
  browseGroups(filters) { throw new Error('not implemented'); }

  /** @returns {StudyGroup[]} groups where the student is organiser or member */
  getMyGroups(student) { throw new Error('not implemented'); }
}
