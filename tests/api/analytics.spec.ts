import { test, expect } from '@playwright/test';
import { env } from '../../config/env';

test('GET /api/analytics/events returns events from the last 24h', async ({ request }) => {
  const response = await request.get('/api/analytics/events', {
    headers: {
      Authorization:
        'Basic ' + Buffer.from(`${env.analyticsBasicUser}:${env.analyticsBasicPassword}`).toString('base64'),
    },
  });

  expect(response.ok()).toBeTruthy();
  const events = await response.json();
  expect(Array.isArray(events)).toBeTruthy();
});
