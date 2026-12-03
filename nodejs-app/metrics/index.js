import * as promClient from '@prometheus-io/client';

// Collect default system metrics
export const collectDefaultMetrics = promClient.collectDefaultMetrics;

// Collect counter metrics for request counts
export const httpRequestCounter = new promClient.Counter({
  name: 'nodejs_demo_http_requests_total',
  help: 'Total number of HTTP requests',
  labelNames: ['method', 'route', 'status_code'],
});

// Collect gauge metrics for active connection tracking
export const httpActiveConnections = new promClient.Gauge({
  name: 'nodejs_demo_http_active_connections',
  help: 'Current active HTTP connections',
});

// Collect histogram metrics for HTTP latency
export const httpRequestDuration = new promClient.Histogram({
  name: 'nodejs_demo_http_request_duration_seconds',
  help: 'Duration of HTTP requests in seconds',
  labelNames: ['method', 'route', 'status_code'],
  buckets: [0.05, 0.1, 0.5, 1, 2, 5],
});
