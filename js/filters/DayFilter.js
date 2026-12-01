// js/filters/DayFilter.js · Owner: Artesa
import { GroupFilter } from './GroupFilter.js';

/** Keeps only groups with a session on a given weekday. Extension: added without changing browseGroups(). */
export class DayFilter extends GroupFilter {
  /** @inheritdoc */
  matches(group) {
    throw new Error('not implemented');
  }
}
