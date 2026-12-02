import { expect, test } from '@playwright/test';

test('the deployed site exposes the online CMS but not the local proxy', async ({ request }) => {
  for (const path of ['admin/', 'admin/config.yml']) {
    const response = await request.get(path);
    expect(response.status()).toBe(200);
  }

  const config = await (await request.get('admin/config.yml')).text();
  expect(config).not.toContain('8081');
  expect(config).not.toContain('local_backend');
  expect(config).toContain('https://sso.diegoesteves.ink');
  expect(config).toContain('api/decap/auth');
});
