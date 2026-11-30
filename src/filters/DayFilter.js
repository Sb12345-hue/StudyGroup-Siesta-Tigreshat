import { GroupFilter } from './GroupFilter.js';

const DAY_NAMES = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

/**
 * Concrete strategy: matches groups with a session on a given day of the week.
 * It was added without changing browseGroups(), which shows the Strategy
 * pattern working: a new search option is just a new class.
 *
 * Owner: Artesa.
 */
export class DayFilter extends GroupFilter {
  #day;

  /**
   * @param {number|string} day 0-6 (0 = Sunday, like Date.getDay()) or a day name such as "Monday"
   */
  constructor(day) {
    super();
    const index = typeof day === 'string'
      ? DAY_NAMES.findIndex((d) => d.toLowerCase() === day.trim().toLowerCase())
      : day;
    if (!Number.isInteger(index) || index < 0 || index > 6) {
      throw new Error(`Invalid day: ${day}`);
    }
    this.#day = index;
  }

  /** @returns {string} the day name, e.g. "Monday" */
  get day() {
    return DAY_NAMES[this.#day];
  }

  /**
   * @param {import('../domain/StudyGroup.js').StudyGroup} group
   * @returns {boolean} true if at least one of the group's sessions is on this day
   */
  matches(group) {
    return group.sessions.some((session) => session.start.getDay() === this.#day);
  }
}
