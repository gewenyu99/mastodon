import posthog from 'posthog-js';

let initialized = false;

export function initializePostHog() {
  if (initialized) return posthog;

  const token = import.meta.env.VITE_PUBLIC_POSTHOG_PROJECT_TOKEN as
    | string
    | undefined;
  const host = import.meta.env.VITE_PUBLIC_POSTHOG_HOST as string | undefined;

  if (!token || !host) {
    if (import.meta.env.DEV) {
      const missing = !token
        ? 'VITE_PUBLIC_POSTHOG_PROJECT_TOKEN'
        : 'VITE_PUBLIC_POSTHOG_HOST';
      throw new Error(
        `${missing} variable required by PostHog is missing or un-configured, this causes events to be silently missed. This error stops appearing once ${missing} is configured`,
      );
    }
    return undefined;
  }

  posthog.init(token, {
    api_host: host,
    defaults: '2026-01-30',
    capture_exceptions: true,
  });
  initialized = true;

  return posthog;
}

export { posthog };
