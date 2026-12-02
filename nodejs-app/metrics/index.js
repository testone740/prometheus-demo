import * as promClient from '@prometheus-io/client';

// Collect default system metrics
export const collectDefaultMetrics = promClient.collectDefaultMetrics;

// Collect counter metrics for request counts
export const httpRequestCounter = new promClient.Counter({
  name: 'nodejs_demo_http_requests_total',
  help: 'Total number of HTTP requests',
  labelNames: ['method', 'route', 'status_code'],
});
