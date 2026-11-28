/**
 * Coordinates courses, groups and sessions.
 *
 * STUB - owner: Dea (create, find), Artesa (browse, getMyGroups). Method names match the class diagram.
 */
export class GroupManager {
  addCourse(course) {
    throw new Error('Not implemented: GroupManager.addCourse');
  }

  findCourse(code) {
    throw new Error('Not implemented: GroupManager.findCourse');
  }

  browseGroups(filter) {
    throw new Error('Not implemented: GroupManager.browseGroups');
  }

  getMyGroups(student) {
    throw new Error('Not implemented: GroupManager.getMyGroups');
  }

  createGroup(organiser, course, name, maxMembers) {
    throw new Error('Not implemented: GroupManager.createGroup');
  }

  joinGroup(student, groupId) {
    throw new Error('Not implemented: GroupManager.joinGroup');
  }

  leaveGroup(student, groupId) {
    throw new Error('Not implemented: GroupManager.leaveGroup');
  }

  addSession(student, groupId, start, location) {
    throw new Error('Not implemented: GroupManager.addSession');
  }
}
