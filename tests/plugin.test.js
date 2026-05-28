import test from 'node:test';
import assert from 'node:assert/strict';

import { createHarptosTimelineCard } from '../src/plugin.js';

test('throws when end date is before start date', async () => {
  globalThis.miro = {
    board: {
      createCard: async () => ({}),
    },
  };

  await assert.rejects(
    createHarptosTimelineCard({
      title: 'Event',
      start: '2026-01-10',
      end: '2026-01-01',
      drYear: 1491,
    }),
    /End date must be on or after start date/,
  );
});

test('uses Untitled Event when title is missing', async () => {
  let createdCardTitle = '';
  globalThis.miro = {
    board: {
      createCard: async ({ title }) => {
        createdCardTitle = title;
        return {};
      },
    },
  };

  await createHarptosTimelineCard({
    title: '',
    start: '2026-01-01',
    end: '2026-01-02',
    drYear: 1491,
  });

  assert.match(createdCardTitle, /^Untitled Event\n/);
});
