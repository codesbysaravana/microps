import { Request, Response, NextFunction } from 'express';
import client from 'prom-client';
import { pool } from '../config/db';

export const registry = new client.Registry();
registry.setDefaultLabels({ app: 'microps-backend' });
client.collectDefaultMetrics({ register: registry });

const httpDuration = new client.Histogram({
  name: 'microps_http_request_duration_seconds',
  help: 'HTTP request latency in seconds',
  labelNames: ['method', 'route', 'status'] as const,
  buckets: [0.01, 0.025, 0.05, 0.1, 0.25, 0.5, 1, 2.5, 5, 10],
  registers: [registry],
});

export const sseConnections = new client.Gauge({
  name: 'microps_sse_connections',
  help: 'Open SSE build-log streams',
  registers: [registry],
});

export const buildsTotal = new client.Counter({
  name: 'microps_builds_total',
  help: 'Tenant builds finished by the worker, by result',
  labelNames: ['result'] as const,
  registers: [registry],
});

export const buildDuration = new client.Histogram({
  name: 'microps_build_duration_seconds',
  help: 'Tenant build + deploy job duration in seconds',
  labelNames: ['result'] as const,
  buckets: [15, 30, 60, 120, 240, 480, 900, 1800],
  registers: [registry],
});

new client.Gauge({
  name: 'microps_pg_pool_connections',
  help: 'Postgres pool connections by state',
  labelNames: ['state'] as const,
  registers: [registry],
  collect() {
    this.set({ state: 'total' }, pool.totalCount);
    this.set({ state: 'idle' }, pool.idleCount);
    this.set({ state: 'waiting' }, pool.waitingCount);
  },
});

/** Wire BullMQ queue depth and worker outcomes. Called once from builder.service. */
export function instrumentBuilds(queue: { getJobCounts: (...t: any[]) => Promise<Record<string, number>> }, worker: any): void {
  new client.Gauge({
    name: 'microps_build_queue_jobs',
    help: 'BullMQ tenant-builds jobs by state',
    labelNames: ['state'] as const,
    registers: [registry],
    async collect() {
      try {
        const c = await queue.getJobCounts('waiting', 'active', 'delayed', 'failed', 'completed');
        for (const [state, n] of Object.entries(c)) this.set({ state }, n);
      } catch { /* redis down: leave last values */ }
    },
  });
  const secs = (job: any) => (job?.finishedOn && job?.processedOn ? (job.finishedOn - job.processedOn) / 1000 : undefined);
  worker.on('completed', (job: any) => {
    buildsTotal.inc({ result: 'success' });
    const d = secs(job); if (d !== undefined) buildDuration.observe({ result: 'success' }, d);
  });
  worker.on('failed', (job: any) => {
    buildsTotal.inc({ result: 'failed' });
    const d = secs(job); if (d !== undefined) buildDuration.observe({ result: 'failed' }, d);
  });
}

export function httpMetrics(req: Request, res: Response, next: NextFunction): void {
  const end = httpDuration.startTimer();
  res.on('finish', () => {
    // Use the matched route pattern, never the raw URL, to keep label cardinality bounded.
    const route = req.route?.path ? `${req.baseUrl}${req.route.path}` : 'unmatched';
    end({ method: req.method, route, status: String(res.statusCode) });
  });
  next();
}

export async function metricsHandler(req: Request, res: Response): Promise<void> {
  // Only the internal Prometheus container should read this. Anything that came through nginx carries X-Forwarded-For.
  if (req.headers['x-forwarded-for'] || req.headers['cf-connecting-ip']) {
    res.status(404).end();
    return;
  }
  res.set('Content-Type', registry.contentType);
  res.end(await registry.metrics());
}
