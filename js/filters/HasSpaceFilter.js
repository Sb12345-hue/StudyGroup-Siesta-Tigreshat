// js/filters/HasSpaceFilter.js · Owner: Artesa
import { GroupFilter } from './GroupFilter.js';

/** Keeps only groups with free places. */
export class HasSpaceFilter extends GroupFilter {
  /** @inheritdoc */
  matches(group) {
    throw new Error('not implemented');
  }
}
