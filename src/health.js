/**
 * Returns a lightweight application health payload.
 * This helper is side-effect free and does not access external services.
 */
export function getHealthStatus({ version = 'dev', now = new Date() } = {}) {
  return {
    status: 'ok',
    version,
    timestamp: now.toISOString(),
  };
}
