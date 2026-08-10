export type TestUser = {
  name: string;
  email: string;
  password: string;
};

export function uniqueUser(): TestUser {
  const id = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
  return {
    name: `QA User ${id}`,
    email: `qa.user.${id}@example.com`,
    password: 'TestPass123!',
  };
}
