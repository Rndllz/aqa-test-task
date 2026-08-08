export function uniqueUser() {
  const id = Date.now();
  return {
    name: `QA User ${id}`,
    email: `qa.user.${id}@example.com`,
    password: 'TestPass123!',
  };
}
