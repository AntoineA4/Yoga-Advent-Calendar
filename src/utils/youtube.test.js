import test from 'node:test';
import assert from 'node:assert/strict';
import { getYoutubeId } from './youtube.js';

const ID = 'dcwDS-6oha4';

test('formats acceptés', () => {
  for (const value of [
    ID,
    ` ${ID} `,
    `https://www.youtube.com/watch?v=${ID}`,
    `https://www.youtube.com/watch?list=abc&v=${ID}&t=10s`,
    `https://m.youtube.com/watch?v=${ID}`,
    `https://youtu.be/${ID}?si=xyz`,
    `https://www.youtube.com/shorts/${ID}`,
    `https://www.youtube.com/embed/${ID}`,
    `youtube.com/watch?v=${ID}`,
  ]) {
    assert.equal(getYoutubeId(value), ID, value);
  }
});

test('valeurs refusées', () => {
  for (const value of [
    '',
    '   ',
    null,
    undefined,
    42,
    'bonjour',
    'https://vimeo.com/12345',
    'https://www.youtube.com/watch',
    'https://www.youtube.com/watch?v=court',
    `https://exemple.com/watch?v=${ID}`,
    `https://youtube.com.exemple.com/watch?v=${ID}`,
  ]) {
    assert.equal(getYoutubeId(value), null, String(value));
  }
});
