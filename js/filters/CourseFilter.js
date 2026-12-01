// js/filters/CourseFilter.js · Owner: Artesa
import { GroupFilter } from './GroupFilter.js';

/** Keeps only groups of one course. */
export class CourseFilter extends GroupFilter {
  /** @inheritdoc */
  matches(group) {
    throw new Error('not implemented');
  }
}
