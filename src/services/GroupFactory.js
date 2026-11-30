
import { StudyGroup, FACTORY_KEY } from '../domain/StudyGroup.js';

/**
 * Simple Factory: the only place that creates StudyGroups.
 */
export class GroupFactory {
  #nextId = 1;

  createGroup(organiser, course, name, maxMembers) {
    this.#validate(course, name, maxMembers);

    const group = new StudyGroup(
      FACTORY_KEY,
      this.#nextId++,
      name.trim(),
      course,
      organiser,
      maxMembers
    );

    group.addMember(organiser);

    return group;
  }

  #validate(course, name, maxMembers) {
    if (!course) {
      throw new Error('A valid course is required');
    }

    if (typeof name !== 'string' || name.trim() === '') {
      throw new Error('Group name is required');
    }

    if (
      !Number.isInteger(maxMembers) ||
      maxMembers < 2 ||
      maxMembers > 12
    ) {
      throw new Error('Group size must be between 2 and 12');
    }
  }
}
