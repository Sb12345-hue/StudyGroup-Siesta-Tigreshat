import { GroupFilter } from './GroupFilter.js';

/**
 * Matches groups with a session on a given day. Added without changing browseGroups().
 *
 * STUB - owner: Artesa. Method names match the class diagram.
 */
export class DayFilter extends GroupFilter {
  matches(group) {
    throw new Error('Not implemented: DayFilter.matches');
  }
}
