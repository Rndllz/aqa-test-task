import { env } from '../config/env';
import { uniqueUser } from './testUser';

async function apiCall(method: string, path: string, body?: unknown, token?: string) {
  const res = await fetch(env.baseURL + path, {
    method,
    headers: {
      'Content-Type': 'application/json',
      'X-Access-Key': env.accessKey,
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
    body: body ? JSON.stringify(body) : undefined,
  });
  const json = await res.json().catch(() => ({}));
  return { ok: res.ok, status: res.status, json };
}

export async function registerAndLogin() {
  const user = uniqueUser();
  const registerRes = await apiCall('POST', '/api/auth/register', {
    name: user.name,
    email: user.email,
    password: user.password,
    gender: 0,
    internalAnalyticsConsent: true,
  });
  if (!registerRes.ok) {
    throw new Error(`registerAndLogin: register failed with ${registerRes.status}: ${JSON.stringify(registerRes.json)}`);
  }

  const loginRes = await apiCall('POST', '/api/auth/login', { email: user.email, password: user.password });
  if (!loginRes.ok) {
    throw new Error(`registerAndLogin: login failed with ${loginRes.status}: ${JSON.stringify(loginRes.json)}`);
  }

  return { user, token: loginRes.json.token as string };
}

export async function createTodo(token: string, title: string) {
  const res = await apiCall('POST', '/api/todos', { title }, token);
  if (!res.ok) {
    throw new Error(`createTodo failed with ${res.status}: ${JSON.stringify(res.json)}`);
  }
  return res.json.todo;
}

export async function loginAdmin() {
  const loginRes = await apiCall('POST', '/api/auth/login', { email: env.adminEmail, password: env.adminPassword });
  if (!loginRes.ok) {
    throw new Error(`loginAdmin: login failed with ${loginRes.status}: ${JSON.stringify(loginRes.json)}`);
  }
  return { token: loginRes.json.token as string };
}
