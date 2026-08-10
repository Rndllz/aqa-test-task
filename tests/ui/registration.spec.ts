import { test } from '../../fixtures/app';
import { uniqueUser } from '../../utils/testUser';

test('user can register and land on the dashboard', async ({ app }) => {
  const user = uniqueUser();
  const { registerPage, dashboardPage } = app;

  await registerPage.open();
  await registerPage.register(user);

  await dashboardPage.expectLoaded();
});

test('registered user can log in', async ({ app, request }) => {
  const user = uniqueUser();

  const response = await request.post('/api/auth/register', {
    data: { name: user.name, email: user.email, password: user.password, gender: 0, internalAnalyticsConsent: true },
  });
  if (!response.ok()) {
    throw new Error(`Setup failed: POST /api/auth/register returned ${response.status()}`);
  }

  const { loginPage, dashboardPage } = app;

  await loginPage.open();
  await loginPage.login(user.email, user.password);

  await dashboardPage.expectLoaded();
});
