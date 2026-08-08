import 'dotenv/config';

function required(name: string): string {
  const value = process.env[name];
  if (!value) {
    throw new Error(`Missing required env var: ${name}. Copy .env.example to .env and fill it in.`);
  }
  return value;
}

export const env = {
  baseURL: process.env.BASE_URL ?? 'https://qa-a.recruitment.mediamarslab.com',
  get accessKey() {
    return required('X_ACCESS_KEY');
  },
  get adminEmail() {
    return required('ADMIN_EMAIL');
  },
  get adminPassword() {
    return required('ADMIN_PASSWORD');
  },
  get analyticsBasicUser() {
    return required('ANALYTICS_BASIC_USER');
  },
  get analyticsBasicPassword() {
    return required('ANALYTICS_BASIC_PASSWORD');
  },
};
