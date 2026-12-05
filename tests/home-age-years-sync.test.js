/** Two-way sync: age-group chips ↔ "age in years" field (Oran: U13 showed a grey 12). */
import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { data } from './helpers.js';
import { yearsFieldFromCategory, parseAgeYearsPhrase, uToProductCategory } from '../js/ages.js';

const ages = data.ages;

describe('home age group ↔ years field', () => {
  it('picking a group sets the field value (not a placeholder): U13 → 13; ranges use the upper edge', () => {
    assert.equal(yearsFieldFromCategory('U13', ages), 13);
    assert.equal(yearsFieldFromCategory('U14', ages), 14);
    assert.equal(yearsFieldFromCategory('U9-U10', ages), 10, 'range upper edge');
    assert.equal(yearsFieldFromCategory('U15-U16', ages), 16, 'range upper edge');
    assert.equal(yearsFieldFromCategory('U17-U19', ages), 19, 'range upper edge');
    assert.equal(yearsFieldFromCategory('senior', ages), null, 'adults: no single number');
  });

  it('typing an age selects the matching group, including inside a range, via the existing mapping', () => {
    const pick = (n) => parseAgeYearsPhrase(`בני ${n}`, ages)?.ageCategory || uToProductCategory(n);
    assert.equal(pick(13), 'U13');
    assert.equal(pick(12), 'U12');
    assert.equal(pick(10), 'U9-U10', 'inside U9–U10');
    assert.equal(pick(9), 'U9-U10');
    assert.equal(pick(15), 'U15-U16', 'inside U15–U16');
    assert.equal(pick(16), 'U15-U16');
    assert.equal(pick(17), 'U17-U19');
    assert.equal(pick(25), 'senior');
  });
});
